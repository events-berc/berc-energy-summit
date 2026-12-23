import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { setTimeout } from "node:timers/promises";
import { after, before, test } from "node:test";

// Run npm test and npm run build first. No extra test framework or browser needed.
const require = createRequire(import.meta.url);
const { currentEdition, publishedEditions } = require("../.preview/test-build/src/content/editions");
let server;
let baseUrl;
let output = "";

before(async () => {
  const socket = createServer();
  socket.listen(0, "127.0.0.1");
  await once(socket, "listening");
  const { port } = socket.address();
  await new Promise((resolve) => socket.close(resolve));
  baseUrl = `http://127.0.0.1:${port}`;
  server = spawn(process.execPath, [
    "node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", String(port),
  ], { stdio: ["ignore", "pipe", "pipe"], windowsHide: true });
  server.stdout.on("data", (data) => { output += data; });
  server.stderr.on("data", (data) => { output += data; });
  for (let attempt = 0; attempt < 100; attempt++) {
    if (server.exitCode !== null) throw new Error(output);
    try {
      const response = await fetch(baseUrl);
      await response.body?.cancel();
      if (response.status === 200) return;
    } catch { /* The server is still starting. */ }
    await setTimeout(100);
  }
  throw new Error(`Preview server failed to start: ${output}`);
}, { timeout: 20000 });

after(async () => {
  if (server && server.exitCode === null) {
    server.kill();
    await once(server, "exit");
  }
});

test("home and permanent current-year page agree; the program anchor and archive survive", async () => {
  const home = await (await fetch(baseUrl)).text();
  const response = await fetch(`${baseUrl}/${currentEdition.year}`);
  const yearPage = await response.text();
  assert.equal(response.status, 200);
  assert.equal(home.match(/<h1\b[^>]*>(.*?)<\/h1>/s)?.[1], yearPage.match(/<h1\b[^>]*>(.*?)<\/h1>/s)?.[1]);
  assert.ok(home.includes(currentEdition.name));
  assert.ok(yearPage.includes('id="program"'));
  assert.ok(yearPage.includes('href="#program"'));
  assert.ok(yearPage.includes("Explore the program"));
  if (currentEdition.registrationUrl) {
    for (const page of [home, yearPage]) {
      assert.ok(page.includes(`href="${currentEdition.registrationUrl}"`));
      assert.ok(page.includes("Register for the Summit"));
    }
  }
  assert.ok(yearPage.includes('href="https://bercsummit2026.com/"'));
  const canonical = yearPage.match(/<link rel="canonical" href="([^"]+)"/);
  if (canonical) {
    assert.ok(canonical[1].endsWith(`/${currentEdition.year}`));
    assert.ok(home.includes(`href="${canonical[1]}"`));
  }
});

test("each published year has its own metadata and image; unregistered years return 404", async () => {
  for (const edition of publishedEditions) {
    const response = await fetch(`${baseUrl}/${edition.year}`);
    const html = await response.text();
    assert.equal(response.status, 200);
    assert.ok(html.includes(`<title>${edition.name} |`));
    for (const path of [edition.heroImage, edition.logo?.src].filter(Boolean)) {
      const image = await fetch(`${baseUrl}${path}`);
      assert.equal(image.status, 200);
      assert.match(image.headers.get("content-type"), /^image\//);
      await image.body?.cancel();
    }
  }
  for (const year of ["9999", "2027-extra", "constructor", "2026"]) {
    const response = await fetch(`${baseUrl}/${year}`);
    assert.equal(response.status, 404, year);
    await response.body?.cancel();
  }
});

test("sitemap uses permanent local year URLs when a production origin was configured", async () => {
  const response = await fetch(`${baseUrl}/sitemap.xml`);
  assert.equal(response.status, 200);
  const xml = await response.text();
  const locations = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  if (locations.length) {
    assert.deepEqual(locations.map((url) => new URL(url).pathname).sort(), publishedEditions.map(({ year }) => `/${year}`).sort());
  }
  assert.ok(!xml.includes("bercsummit2026.com"));
});

test("section navigation resolves uniquely and pending sections do not publish legacy profiles", async () => {
  const html = await (await fetch(`${baseUrl}/${currentEdition.year}`)).text();
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length, "Duplicate section IDs");
  for (const match of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(ids.includes(match[1]), `Broken section link #${match[1]}`);
  }
  if (currentEdition.sponsorship?.supporters.length === 0) {
    assert.ok(html.includes(currentEdition.sponsorship.announcement));
    assert.ok(!html.includes("/images/sponsors/"), "Past-year sponsor logos must not appear as current supporters");
  }
  const sponsorSection = html.match(/<section id="sponsors"[\s\S]*?<\/section>/)?.[0] ?? "";
  for (const supporter of currentEdition.sponsorship?.supporters ?? []) {
    const name = supporter.name.replaceAll("&", "&amp;");
    assert.ok(sponsorSection.includes(`alt="${name}"`), `Missing sponsor ${supporter.name}`);
    if (supporter.url) assert.ok(sponsorSection.includes(`href="${supporter.url}"`));
    if (supporter.tier) {
      const group = sponsorSection.match(new RegExp(`<div[^>]*data-tier="${supporter.tier.toLowerCase()}"[\\s\\S]*?<\\/ul>`))?.[0] ?? "";
      assert.ok(group.includes(`alt="${name}"`), `Wrong tier for ${supporter.name}`);
    }
    const logo = await fetch(`${baseUrl}${supporter.logo}`);
    assert.equal(logo.status, 200, `Missing logo for ${supporter.name}`);
    assert.match(logo.headers.get("content-type"), /^image\//);
    await logo.body?.cancel();
  }
  if (currentEdition.team?.members.length === 0) {
    assert.ok(html.includes(currentEdition.team.announcement));
    assert.ok(!html.includes("/images/OrgTeam/"), "Past-year team profiles must not appear as the current team");
  }
  for (const member of currentEdition.team?.members ?? []) {
    assert.ok(html.includes(member.name), `Missing team member ${member.name}`);
    if (member.linkedin) assert.ok(html.includes(`href="${member.linkedin}"`), `Missing profile for ${member.name}`);
    if (member.image) {
      const response = await fetch(`${baseUrl}${member.image}`);
      assert.equal(response.status, 200, `Missing headshot for ${member.name}`);
      assert.match(response.headers.get("content-type"), /^image\//);
      await response.body?.cancel();
    }
  }
});
