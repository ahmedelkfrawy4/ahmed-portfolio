// Story copy for the case-study pages: section headlines, the people/issues
// behind each problem, and numbered solution callouts. Every line is drawn
// from the project's own overview, problem and solution text in projects.ts.

export type Story = {
  /** Words in the first overview sentence to underline in lime. */
  highlight?: string;
  /** One line above the overview that points to a related project. */
  seeAlso?: { before: string; label: string; href: string };
  problemTitle: [string, string];
  problemNote?: string;
  issues: { who: string; text: string }[];
  solutionTitle: [string, string];
  callouts: { title: string; body: string }[];
  /** Screen shown next to the callouts. */
  solutionImage?: { src: string; type: "phone" | "browser"; label?: string };
  screensTitle: [string, string];
};

export const stories: Record<string, Story> = {
  "mtn-payment": {
    highlight: "the payment layer",
    problemTitle: ["Three people.", "Three problems."],
    problemNote: "a payment touches three people, and each one saw a different problem",
    issues: [
      { who: "The client", text: "Installment terms and bank details were explained over chat, which felt unsafe and slow." },
      { who: "Sales", text: "Receipts arrived in different channels, with no single status to check." },
      { who: "Accounting", text: "Installment schedules were tracked by hand, so missed payments were easy to miss." },
    ],
    solutionTitle: ["One checkout.", "Zero guesswork."],
    callouts: [
      { title: "Monthly amount on every plan", body: "The plan picker shows what you pay each month before you choose." },
      { title: "Bank details + receipt, one screen", body: "No more chat threads: transfer and upload in the same step." },
      { title: "Fees before the pay button", body: "Nothing surprising after the click." },
      { title: "One status for sales + accounting", body: "Every payment enters an approval workflow." },
    ],
    solutionImage: { src: "/projects/mtn-payment/checkout-ar.jpg", type: "browser", label: "Arabic RTL" },
    screensTitle: ["The", "wallet."],
  },
  "fittra-clinic": {
    highlight: "warm and trustworthy",
    seeAlso: { before: "For the members' platform, see", label: "Bayt Al-Onoutha", href: "/projects/bayt-alonoutha" },
    problemTitle: ["Clinical", "or chaotic."],
    problemNote: "most clinic sites in the region pick one",
    issues: [
      { who: "Clinic sites", text: "Most read as either over-clinical or over-decorative." },
      { who: "Patients", text: "They struggle to find services, and booking flows are buried." },
      { who: "The brand", text: "The voice rarely matches the calm in-clinic experience." },
    ],
    solutionTitle: ["Calm", "by design."],
    callouts: [
      { title: "Arabic-first by default", body: "Generous spacing and warm brand colour, designed RTL from the start." },
      { title: "Services + booking up front", body: "A service architecture that scans fast." },
      { title: "One language, end to end", body: "The same visual language from landing page to booking confirmation." },
    ],
    solutionImage: { src: "/projects/fittra-clinic/calendar.jpg", type: "browser", label: "Booking" },
    screensTitle: ["The", "screens."],
  },
  "magdi-yacoub": {
    problemTitle: ["Stressed people.", "Broken tools."],
    problemNote: "none of these are fun problems. all of them are critical",
    issues: [
      { who: "Patients", text: "The complaint system was unusable when patients were already stressed." },
      { who: "Staff", text: "Frontline staff were drowning in paperwork." },
      { who: "The gap", text: "There was no patient-facing app at all." },
    ],
    solutionTitle: ["Three products.", "One calm voice."],
    callouts: [
      { title: "A redesigned complaint flow", body: "Every screen stripped to its essential action." },
      { title: "An OVR system for staff", body: "An internal tool for logging incidents." },
      { title: "A patient-support mobile app", body: "Calm typography, big targets, no jargon." },
    ],
    screensTitle: ["The", "screens."],
  },
  brandi: {
    problemTitle: ["Too loud.", "Too lost."],
    problemNote: "the home screen was fighting itself",
    issues: [
      { who: "The home", text: "The hero and promotions competed for attention, so users couldn't decide what to do." },
      { who: "Navigation", text: "Labels and icons varied, slowing wayfinding. Mixed languages added load." },
      { who: "The CTAs", text: "Primary actions weren't prioritized, which hurt conversion." },
    ],
    solutionTitle: ["One job", "per screen."],
    callouts: [
      { title: "A clarity-first home", body: "One hero, one message, one bold CTA." },
      { title: "Five tabs, locked", body: "Icon + label: Home, Categories, Search, Favorites, Account." },
      { title: "One language per section", body: "With a clear locale switch." },
      { title: "Built to convert", body: "Sticky CTAs and a three-step checkout." },
    ],
    solutionImage: { src: "/projects/brandi/orders.jpg", type: "phone", label: "Orders" },
    screensTitle: ["The", "app."],
  },
  injaz: {
    problemTitle: ["A huge library.", "No clear home."],
    problemNote: "for students who are often anxious before a high-stakes test",
    issues: [
      { who: "The catalogue", text: "Courses, notes and exams had no home as organised as the material." },
      { who: "Learners", text: "They needed to find the right track fast, across many different exams." },
      { who: "Every screen", text: "Had to be Arabic-first, RTL and reassuring, on any device." },
    ],
    solutionTitle: ["Pick your exam.", "Start in seconds."],
    callouts: [
      { title: "Exam tracks first", body: "Qudurat, Tahsili, IELTS, STEP and the professional licence lead the landing page." },
      { title: "Cards that answer questions", body: "Price, seats and enrolment at a glance." },
      { title: "A lower barrier to start", body: "A calm sign-in, a step-by-step joining guide and proof from real subscribers." },
      { title: "One design system", body: "Purple and gold, across web and mobile." },
    ],
    solutionImage: { src: "/projects/injaz/categories.jpg", type: "browser", label: "Exam tracks" },
    screensTitle: ["The", "platform."],
  },
  "baba-guide": {
    problemTitle: ["A dozen apps.", "One trip."],
    problemNote: "tours, transport, restaurants, shopping: all in different places",
    issues: [
      { who: "Tourists", text: "Juggled separate apps for tours, transport, restaurants and shopping." },
      { who: "Listings", text: "Scattered, with opaque prices and reviews on separate platforms." },
      { who: "Operators", text: "Alvatan Tours had no single way to publish and manage its inventory." },
    ],
    solutionTitle: ["One app.", "Every stop."],
    callouts: [
      { title: "Discovery to booking", body: "Tours, restaurants, shopping, rides and reviews in one app." },
      { title: "One admin, one truth", body: "A paired dashboard for the operator's whole catalog." },
      { title: "Built for travelers on the move", body: "Calm type and large tap targets in a warm ochre brand." },
    ],
    solutionImage: { src: "/projects/baba-guide/home.png", type: "phone", label: "Home" },
    screensTitle: ["The", "app."],
  },
  "bayt-alonoutha": {
    seeAlso: { before: "For the clinic's website, see", label: "Fittra Clinic", href: "/projects/fittra-clinic" },
    problemTitle: ["Warm content.", "Needed a warm home."],
    problemNote: "never clinical, never overwhelming",
    issues: [
      { who: "Members", text: "Needed to discover courses across many themes and follow their own journey." },
      { who: "Subscriptions", text: "Had to feel confident, on any device." },
      { who: "The feeling", text: "Arabic-first and RTL on web and mobile, without ever feeling clinical." },
    ],
    solutionTitle: ["Six wings.", "One calm home."],
    callouts: [
      { title: "Six content wings", body: "Clear themes that make browsing fast." },
      { title: "Gentle onboarding", body: "A soft sign-in and a browsing experience that scans fast." },
      { title: "A focused player", body: "Video, without distractions." },
      { title: "Tiers + wallet in one place", body: "Transparent subscription tiers next to the wallet and profile." },
    ],
    solutionImage: { src: "/projects/bayt-alonoutha/player.jpg", type: "browser", label: "Video player" },
    screensTitle: ["The", "platform."],
  },
  "edu-xspace": {
    problemTitle: ["Two audiences.", "One app."],
    problemNote: "without splitting into two disjointed apps",
    issues: [
      { who: "Students", text: "Want to discover and start learning fast." },
      { who: "Teachers", text: "Need real tools to publish content and get paid." },
      { who: "Arabic users", text: "Needed full RTL parity, not an afterthought." },
    ],
    solutionTitle: ["One system.", "Two modes."],
    callouts: [
      { title: "A student store", body: "Browse and buy, then learn with the lesson player and PDF reader." },
      { title: "A teacher studio", body: "Create courses and books, go live, track earnings and reviews." },
      { title: "Shared everything", body: "Common components, one bottom nav, one violet brand." },
      { title: "Full Arabic RTL", body: "Every screen, mirrored." },
    ],
    solutionImage: { src: "/projects/edu-xspace/teacher-dashboard.jpg", type: "phone", label: "Teacher studio" },
    screensTitle: ["The", "app."],
  },
  "hiring-platform": {
    problemTitle: ["Endless forms.", "Empty profiles."],
    problemNote: "people, not rows in a database",
    issues: [
      { who: "Candidates", text: "Retyping their whole life into forms, on a phone, so many dropped off before being seen." },
      { who: "Profiles", text: "The ones that did get built came out thin and generic." },
      { who: "Companies", text: "Spent weeks sourcing people who didn't fit." },
    ],
    solutionTitle: ["Just talk.", "Get discovered."],
    callouts: [
      { title: "Voice-first onboarding", body: "Talk for under a minute; the app builds your profile." },
      { title: "Confirm, don't retype", body: "Short steps to refine experience, skills and preferences." },
      { title: "Consent first", body: "Candidates choose when to become discoverable." },
      { title: "One loop for companies", body: "Filter, live count, buy, contact, with names hidden until purchase." },
    ],
    solutionImage: { src: "/projects/hiring-platform/record-voice.jpg", type: "phone", label: "Voice intro" },
    screensTitle: ["The", "product."],
  },
};
