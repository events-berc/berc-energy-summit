import type { SummitEdition } from "./types";

export const edition2027 = {
  year: "2027",
  template: "v1",
  name: "BERC Energy Summit 2027",
  theme: ["The Energy", "Mid-Transition"] as const,
  subtitle: "Managing the Present and Building the Future",
  dates: "February 24–25, 2027",
  location: "University of California, Berkeley",
  organizer: "Organized by BERC, a student-run organization spanning UC Berkeley’s graduate programs.",
  venue: "Most sessions take place in Spieker Forum at Chou Hall, Haas School of Business.",
  logo: { src: "/images/2027/lockup-white-text.png", width: 1813, height: 289 },
  heroImage: "/images/2027/hero-pylons.png",
  programLabel: "Program preview",
  programTitle: "A first look at the program",
  programNote: "Our program is taking shape. Topics below reflect our developing agenda; sessions and speakers will be announced as they are finalized.",
  programAnnouncement: "Full agenda and speaker announcements coming soon.",
  registrationUrl: "https://luma.com/BERCSUMMIT2027",
  description:
    "The Summit is organized by the Berkeley Energy & Resources Collaborative (BERC), a student-run organization with members from graduate programs across UC Berkeley. It brings together students, researchers, policymakers, and industry leaders to ask how we can keep today’s energy system reliable and affordable while building the one we need next.",
  email: "energy_summit-berc@berkeley.edu",
  themeOverview: {
    title: "Understanding the energy mid-transition",
    paragraphs: [
      "The energy transition is not a simple handoff from one system to another. New technologies and infrastructure are expanding while existing energy systems remain essential to economies and everyday life.",
      "These overlapping systems shape one another—and the choices ahead. The 2027 BERC Energy Summit explores how we keep energy affordable, reliable, and resilient today while investing in a cleaner future.",
    ],
    questionsTitle: "Questions shaping the conversation",
    questions: [
      "How do we build a cleaner energy system that costs less and withstands disruption?",
      "How are shifting geopolitics shaping energy investment?",
      "How can workers and communities shape decisions and share in the benefits?",
      "Where can progress in one sector unlock progress in another?",
      "What will decarbonization require beyond electricity?",
    ],
  },
  aboutSummit: {
    title: "20 years of energy conversations at Berkeley",
    paragraphs: [
      "The Energy Summit is the flagship, two-day event of the Berkeley Energy & Resources Collaborative. Entirely student-run, BERC spans 11 colleges and 28 departments across UC Berkeley and partners closely with the Energy Institute at Haas.",
      "Our 20th Summit brings together students, researchers, policymakers, investors, and industry leaders on February 24–25, 2027.",
    ],
    highlights: [
      { value: "20th", label: "BERC Energy Summit" },
      { value: "11", label: "Colleges" },
      { value: "28", label: "Departments" },
    ],
  },
  sponsorship: {
    description: "Partner with BERC to support the next generation of energy leaders and help bring this year's conversations to life.",
    announcement: "2027 sponsors and partners will be announced as they are confirmed.",
    supporters: [
      { name: "PG&E", tier: "Silver", logo: "/images/2027/sponsors/pge.svg", url: "https://www.pge.com/" },
      { name: "Southern California Edison", tier: "Silver", logo: "/images/2027/sponsors/socal-edison.svg", url: "https://www.sce.com/" },
      { name: "InterAmerican Clean Energy Institute", tier: "Bronze", logo: "/images/2027/sponsors/interamerican.png", url: "https://www.cleanenergyamericas.org/" },
      { name: "Bakar Labs for Energy & Materials", tier: "Bronze", logo: "/images/2027/sponsors/bakar-energy-materials.svg", url: "https://energy-materials.bakarlabs.org/" },
      { name: "Lawrence Berkeley National Laboratory", tier: "Bronze", logo: "/images/2027/sponsors/berkeley-lab.png", url: "https://www.lbl.gov/" },
    ],
  },
  eventDetails: {
    room: "Spieker Forum · Chou Hall, 6th floor",
    address: [
      "Haas School of Business",
      "University of California, Berkeley",
      "2220 Piedmont Avenue",
      "Berkeley, CA 94720",
    ],
    timeNote: "Daily hours and check-in details will be announced with the full agenda.",
    mapUrl: "https://maps.google.com/?q=Haas+School+of+Business+Berkeley",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d787.3823814599712!2d-122.25395!3d37.8716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80857c2574c9e439%3A0x5c5d3a5c5b3c5e5f!2sHaas%20School%20of%20Business%2C%20UC%20Berkeley!5e0!3m2!1sen!2sus!4v1709427600000!5m2!1sen!2sus",
    arrival: [
      { title: "By BART", description: "Downtown Berkeley station provides transit access to the Berkeley campus. Allow time to walk through campus to Haas." },
      { title: "By car", description: "Parking is available in campus garages. Fees and campus parking rules apply." },
      { title: "Staying nearby", description: "Accommodation is available in downtown Berkeley and near the UC Berkeley campus." },
    ],
  },
  organization: {
    paragraphs: [
      "The Berkeley Energy & Resources Collaborative (BERC) is a multidisciplinary network of UC Berkeley students, alumni, faculty, and industry professionals. BERC is entirely student-run and spans 11 colleges and 28 departments across UC Berkeley.",
      "We plan and host events throughout the year, including the annual Energy Summit and Resources Symposium, BERCshop panels, the Clean Energy Speaker Series course at the Haas School of Business, and Climate Change 101 for Berkeley students. Our close partnership with the Energy Institute at Haas connects our members with research and industry applications.",
    ],
    backgroundImage: "/images/Dusk_Chao_694f32bf0e9ef81016789076834d1a45.jpg",
    url: "https://berc.berkeley.edu/",
  },
  team: {
    description: "A student-run Summit, built by a team from across UC Berkeley's graduate programs.",
    announcement: "Meet the 2027 organizing team here soon.",
    // Headshots are stored locally so profile URL changes cannot break the page.
    members: [
      { name: "Lukin Jacob", role: "VP of Summit", linkedin: "https://www.linkedin.com/in/lukin-jacob/", image: "/images/OrgTeam/Lukin Jacob.jpeg" },
      { name: "Tomas Coello", role: "VP of Summit", linkedin: "https://www.linkedin.com/in/tomas-coello-b97b331b5/", image: "/images/OrgTeam/Tomas Coello.png" },
      { name: "Prateek", role: "Director of Content", linkedin: "https://www.linkedin.com/in/prateeksrivastava-impactchange/", image: "/images/OrgTeam/2027-Prateek.jpg" },
      { name: "Alied", role: "Director of Content", linkedin: "https://www.linkedin.com/in/aliedmonica/", image: "/images/OrgTeam/2027-Alied.jpg" },
      { name: "Sabrina", role: "Director of Content", linkedin: "https://www.linkedin.com/in/sabrina-cao/", image: "/images/OrgTeam/2027-Sabrina.jpg" },
      { name: "Becca", role: "Director of Workshops", linkedin: "https://www.linkedin.com/in/rebecca-pu/", image: "/images/OrgTeam/2027-Becca.jpg" },
      { name: "Grace Pratt", role: "Director of Workshops", linkedin: "https://www.linkedin.com/in/grace-pratt/", image: "/images/OrgTeam/2027-Grace.jpg" },
      { name: "Jason Parker", role: "Director of Workshops", linkedin: "https://www.linkedin.com/in/jason-chance-parker/", image: "/images/OrgTeam/2027-Jason.jpg" },
      { name: "Margaret Phipps", role: "Volunteer Coordinator", linkedin: "https://www.linkedin.com/in/margaret-phipps/", image: "/images/OrgTeam/2027-Margaret.jpg" },
      { name: "Elizabeth Baer", role: "Marketing and Media Coordinator", linkedin: "https://www.linkedin.com/in/elizabaer/", image: "/images/OrgTeam/2027-Elizabeth.jpg" },
      { name: "Sam Fynn", role: "Director of Finance & Logistics", linkedin: "https://www.linkedin.com/in/sfynn/", image: "/images/OrgTeam/2027-Sam.jpg" },
    ],
  },
  themes: [
    {
      title: "Managing the Present",
      description:
        "Keep energy reliable and affordable as demand grows, infrastructure ages, and communities adapt.",
    },
    {
      title: "Building the Future",
      description:
        "Put new technologies, infrastructure, financing, and policy to work for a cleaner energy system.",
    },
  ],
  program: [
    {
      day: "Day 1",
      date: "February 24",
      dateTime: "2027-02-24",
      title: "Workshops, startups & careers",
      description:
        "Work through practical energy transition challenges, meet energy employers, and hear from emerging startups.",
      topics: [
        {
          title: "Grid planning & infrastructure risk",
          description: "Planning and protecting the energy systems we depend on.",
        },
        {
          title: "Energy assets & community benefits",
          description: "Asset retirements, local priorities, and community agreements.",
        },
        {
          title: "Financing first-of-a-kind projects",
          description: "Getting new energy technologies from first project to scale.",
        },
        {
          title: "Pitch competition",
          description: "Emerging ventures working on the energy transition.",
        },
        {
          title: "Career mixer & networking",
          description: "Connect with energy employers and the wider BERC community.",
        },
      ],
    },
    {
      day: "Day 2",
      date: "February 25",
      dateTime: "2027-02-25",
      title: "Keynotes & conversations",
      description:
        "Hear from leaders across energy, finance, policy, and research on the decisions shaping the next phase of the transition.",
      topics: [
        {
          title: "Energy markets & geopolitics",
          description: "Energy security and the forces reshaping global markets.",
        },
        {
          title: "Supply chains & infrastructure finance",
          description: "What it takes to build, fund, and scale energy infrastructure.",
        },
        {
          title: "Data centers & emerging technologies",
          description: "New electricity demand, advanced nuclear, and pathways to deployment.",
        },
        {
          title: "Transportation & industrial decarbonization",
          description: "Lower-emissions pathways for transport, cement, and steel.",
        },
        {
          title: "Grids & communities in transition",
          description: "Distributed and centralized systems, changing jobs, and local impacts.",
        },
      ],
    },
  ],
} as const satisfies SummitEdition;
