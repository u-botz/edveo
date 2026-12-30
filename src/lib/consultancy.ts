// `wordmark: false` means the logo file is only a symbol, so the name is written beside it.
export const customers: { name: string; logo?: { src: string; width: number; height: number; wordmark: boolean } }[] = [
  { name: "NiALS", logo: { src: "/clients/nials.webp", width: 757, height: 200, wordmark: true } },
  { name: "My Career Navigator", logo: { src: "/clients/my-career-navigator.svg", width: 200, height: 200, wordmark: false } },
  { name: "Mash Magic", logo: { src: "/clients/mash-magic.webp", width: 200, height: 200, wordmark: false } },
  { name: "Mentora Jr", logo: { src: "/clients/mentora-jr.svg", width: 200, height: 200, wordmark: false } },
  { name: "Mentora LearnX", logo: { src: "/clients/mentora-learnx.webp", width: 427, height: 200, wordmark: true } },
  { name: "Learners Edufill", logo: { src: "/clients/learners-edufill.webp", width: 630, height: 200, wordmark: true } },
  { name: "Rakshak Sainik Academy" },
  { name: "Aviator College of Aviation Studies", logo: { src: "/clients/aviator.webp", width: 687, height: 200, wordmark: true } },
];

// Technology comes last on purpose: it supports the growth plan, it is not the headline.
export const capabilities = [
  { id: "consultancy", word: "strategy", photo: "strategy", title: "Education consultancy", short: "A clear direction for your next stage.", description: "Turn your institution’s ambitions into a practical plan. We work with leadership to understand the business, identify priorities and shape a roadmap for sustainable growth.", items: ["Institutional assessment and growth strategy", "Business planning and programme development", "Positioning and expansion planning"], outcome: "A focused roadmap with clear priorities and measures of progress." },
  { id: "branding", word: "brand", photo: "workshop", title: "Branding & marketing", short: "Build recognition. Create meaningful enquiries.", description: "Help the right students and families understand what makes your institution worth choosing. Connect your brand, digital presence and admissions activity around one clear story.", items: ["Brand strategy, identity and communication", "Digital campaigns and lead generation", "Admissions journeys and enquiry follow-up"], outcome: "A coherent brand and a more deliberate path from enquiry to admission." },
  { id: "operations", word: "operations", photo: "planning", title: "Operations & management", short: "Make everyday work work better.", description: "Build the operational foundations for a stronger institution. Clarify responsibilities, improve recurring processes and give leaders a better view of performance.", items: ["Process assessment and operating procedures", "Staff systems and role clarity", "Performance reporting and management visibility"], outcome: "Clearer ownership, repeatable processes and better oversight." },
  { id: "academics", word: "academics", photo: "classroom", title: "Academic development", short: "Put better learning at the heart of growth.", description: "Strengthen what happens in the classroom alongside what happens in the business. Support teachers, review curriculum and make learning outcomes part of the growth conversation.", items: ["Curriculum and programme development", "Teacher development and academic support", "Learning outcome review and improvement"], outcome: "An academic improvement plan connected to teaching and student needs." },
  { id: "technology", word: "technology", photo: "digital", title: "Technology & digital systems", short: "The right systems to support your growth.", description: "Bring learning, admissions and daily administration together with technology that fits the institution. Connect digital decisions to the people and processes they need to support.", items: ["LMS, ERP and CRM solutions", "Institutional websites and workflow automation", "AI tools for education and administration"], outcome: "Connected systems that help your team work with greater clarity." },
] as const;

export const journey = [
  { title: "Understand", description: "Listen to your team, assess the institution and understand where you want to go.", deliverable: "A shared view of your starting point, challenges and ambitions." },
  { title: "Plan", description: "Set priorities and create a practical growth roadmap around your goals.", deliverable: "An agreed scope, clear responsibilities and a plan for the work ahead." },
  { title: "Build", description: "Put the brand, marketing, technology and operating foundations in place.", deliverable: "The capabilities and systems needed to put the plan into practice." },
  { title: "Improve", description: "Strengthen academic quality and help your team build its capabilities.", deliverable: "Improved processes and a team supported to use them." },
  { title: "Scale", description: "Review progress, refine what works and prepare for sustainable growth.", deliverable: "A review of progress against agreed goals and the next set of priorities." },
] as const;

export const institutions = [
  { title: "Schools", heading: "A stronger school, inside and out.", description: "Bring your school’s positioning, admissions, everyday operations and academic development into one growth plan.", focus: ["Parent communication and school identity", "Admissions and institutional systems", "Teacher and curriculum development"] },
  { title: "Coaching centres", heading: "Build beyond the next admission season.", description: "Connect your centre’s reputation and student acquisition with the systems and teaching quality needed to sustain growth.", focus: ["Brand visibility and student enquiries", "Admissions follow-up and centre operations", "Learning delivery and performance review"] },
  { title: "Online academies", heading: "Give your digital academy room to grow.", description: "Build a clearer digital proposition and connect marketing with the platform, learning experience and workflows behind it.", focus: ["Digital positioning and marketing", "Learning platforms and automation", "Student experience and programme development"] },
  { title: "Training & skill institutes", heading: "Turn your expertise into a stronger institution.", description: "Clarify your programmes, reach the right learners and develop the operational foundations for your next stage.", focus: ["Programme positioning and promotion", "Enquiry management and digital systems", "Delivery processes and team development"] },
] as const;
