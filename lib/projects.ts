// Status labels shown on cards and case-study pages:
//   live       → a public product people can use today
//   case-study → shipped or delivered work shown as a case study, no public link
//   internal   → shipped inside a company, not public
export type ProjectStatus = "live" | "case-study" | "internal";

export const statusLabel: Record<ProjectStatus, string> = {
  live: "Live",
  "case-study": "Case study",
  internal: "Internal",
};

export type KeyDecision = { title: string; why: string };

export type ProjectLink = { label: string; href: string };

export type ProjectMockup = {
  label: string;
  type: "phone" | "browser";
  image?: string;
  aspect?: string;
  moreCount?: number;
};

export type ProjectArtifact = {
  label: string;
  caption?: string;
  image: string;
  aspect?: string;
};

export type Project = {
  slug: string;
  n: string;
  name: string;
  client: string;
  sector: string;
  year: string;
  status: ProjectStatus;
  services: string[];
  tagline: string;
  overview: string;
  problem: string;
  solution: string;
  process: string[];
  outcomes: string[];
  liveLinks?: ProjectLink[];
  hero: { bg: string; fg: string; accent: string; image?: string; imageAspect?: string };
  mockups: ProjectMockup[];
  artifacts?: ProjectArtifact[];
  /** Short role title for the TL;DR box, e.g. "Lead UX/UI designer". */
  roleTitle?: string;
  /** What Ahmed personally owned on this project. */
  role?: string;
  /** e.g. "1 designer, 1 PM, 3 developers". Hidden until filled in. */
  team?: string;
  /** e.g. "Web + mobile". */
  platforms?: string;
  /** 2–3 trade-offs: "We chose X over Y" (title) "because Z." (why). */
  decisions?: KeyDecision[];
  /** External references that are not a live product (e.g. a Behance case study). */
  links?: ProjectLink[];
  /** Extra line shown under the outcome list. */
  outcomeNote?: string;
};

export const projects: Project[] = [
  {
    slug: "fittra-clinic",
    n: "01",
    name: "Fittra Clinic — clinic website",
    client: "Fittra Clinic · Roma MPH",
    sector: "Healthcare · Women's Wellness",
    year: "2025 — present",
    status: "live",
    services: ["UI/UX Design", "Web Design", "Brand UI", "Arabic-first / RTL"],
    roleTitle: "Product designer · Roma MPH",
    role:
      "Product designer at Roma MPH. I owned the full design cycle — research with the clinic team, information architecture, Arabic-first UI and developer handoff — on the shared Roma MPH design system.",
    platforms: "Web · desktop + mobile",
    // TODO: team: "e.g. 1 designer, PM, 3 developers",
    decisions: [
      { title: "We chose to design Arabic-first and RTL from the start over translating an English layout", why: "because the brief made Arabic the default for every surface." },
      { title: "We chose to put services and booking front and centre over a brand-first homepage", why: "because patients struggle to find services when booking flows are buried." },
      { title: "We chose a calm tone, generous spacing and warm colour over a clinical or decorative look", why: "because most clinic sites in the region read as one or the other." },
    ],
    tagline:
      "A calm, women-first wellness brand — designed Arabic-first.",
    overview:
      "Fittra Clinic is a women's wellness clinic that needed a digital presence as warm and trustworthy as the experience inside. The brief was Arabic-first by default, with a calm visual tone that turns first-time visitors into booked patients. Every surface — landing page, services, booking — had to feel like the same brand.",
    problem:
      "Most clinic sites in the region read as either over-clinical or over-decorative. Patients struggle to find services, booking flows are buried, and the brand voice rarely matches the calm in-clinic experience.",
    solution:
      "Designed an Arabic-first interface with generous spacing and warm brand colour. Put services and booking front-and-centre with a service architecture that scans fast. Threaded a consistent visual language from landing page to booking confirmation.",
    process: [
      "Stakeholder workshops with the Fittra clinic team to map tone and services",
      "Audit of regional clinic sites and women's wellness brands",
      "Information architecture for services, booking and content",
      "Wireframes → high-fidelity UI built Arabic-first / RTL",
      "Iterative reviews with the clinic team",
      "Hand-off with components, tokens and content guidelines",
    ],
    outcomes: ["Live in Arabic", "Warm clinic brand", "Clear booking flow"],
    liveLinks: [
      { label: "fittraclinic.com", href: "https://fittraclinic.com/ar" },
      { label: "fittrastream.com", href: "https://fittrastream.com/en" },
      { label: "fittratraining.com", href: "https://www.fittratraining.com/ar" },
    ],
    hero: {
      bg: "#FBF7F0",
      fg: "#2B1B3D",
      accent: "#F5B841",
      image: "/projects/fittra-clinic/cover.jpg",
      imageAspect: "16 / 9",
    },
    mockups: [
      {
        label: "Signup",
        type: "browser",
        image: "/projects/fittra-clinic/signup.jpg",
        aspect: "3 / 2",
      },
      {
        label: "Profile",
        type: "browser",
        image: "/projects/fittra-clinic/profile.jpg",
        aspect: "3 / 2",
      },
      {
        label: "Gifts & promotions",
        type: "browser",
        image: "/projects/fittra-clinic/gifts.jpg",
        aspect: "3 / 2",
      },
      {
        label: "Discussion",
        type: "browser",
        image: "/projects/fittra-clinic/discussion.jpg",
        aspect: "3 / 2",
      },
      {
        label: "Calendar",
        type: "browser",
        image: "/projects/fittra-clinic/calendar.jpg",
        aspect: "3 / 2",
      },
      {
        label: "Course page",
        type: "browser",
        image: "/projects/fittra-clinic/course.jpg",
        aspect: "3 / 2",
      },
      {
        label: "+ 12 more screens",
        type: "browser",
        image: "/projects/fittra-clinic/course.jpg",
        aspect: "3 / 2",
        moreCount: 12,
      },
    ],
  },
  {
    slug: "magdi-yacoub",
    n: "02",
    name: "Magdi Yacoub Patient-Care Suite",
    client: "Magdi Yacoub Heart Foundation",
    sector: "Healthcare",
    year: "2022 — 2023",
    status: "internal",
    services: ["UI/UX Design", "Mobile App", "Internal Systems"],
    roleTitle: "Design intern",
    role:
      "Design intern. I redesigned the complaint management process and designed the OVR system and a patient-feedback mobile interface.",
    platforms: "Web (internal) + mobile",
    // TODO: team: "e.g. 1 designer, PM, 3 developers",
    decisions: [
      { title: "We chose to strip every screen to its essential action over keeping the old layouts", why: "because the complaint system was unusable when patients were already stressed." },
      { title: "We chose calm typography, big targets and no jargon over a denser interface", why: "because patients reach these screens at stressful moments." },
    ],
    tagline: "Calm interfaces for people in crisis — not clever ones.",
    overview:
      "A non-profit heart foundation in Aswan needed to fix the way patients submit complaints, the way staff log internal incidents (OVR), and how patients access support on mobile. None of these are 'fun' problems. All of them are critical.",
    problem:
      "The existing complaint system was unusable when patients were already stressed. Staff drowned in paperwork. There was no patient-facing app at all.",
    solution:
      "Designed three products in parallel — a redesigned complaint flow, an internal OVR system for staff, and a patient-support mobile interface. Stripped every screen to its essential action. Used calm typography, big targets, no jargon.",
    process: [
      "Field research with patients and frontline staff",
      "Audit of the existing complaint system — what was failing and why",
      "Information architecture for the OVR (Occurrence Variance Reporting) system",
      "Mobile-first patient app with accessibility-first patterns",
      "Iterated wireframes with foundation stakeholders, then high-fidelity",
      "Hand-off with usage guidelines for the in-house team",
    ],
    outcomes: ["3 products shipped", "Patient-first flows", "Internship"],
    hero: { bg: "#FFD6C4", fg: "#2B1B3D", accent: "#2B1B3D" },
    mockups: [
      { label: "Complaint flow", type: "phone" },
      { label: "OVR dashboard", type: "browser" },
      { label: "Patient app — home", type: "phone" },
      { label: "Support details", type: "phone" },
    ],
  },
  {
    slug: "brandi",
    n: "03",
    name: "Brandi Mobile App",
    client: "Brandi — E-commerce",
    sector: "E-commerce · Mobile",
    year: "Aug – Dec 2025",
    status: "live",
    services: [
      "UX Research",
      "Competitor Audit",
      "User Flows",
      "Mobile App Design",
      "Design System",
    ],
    roleTitle: "Lead UX/UI designer",
    role:
      "Led UX/UI as a part-time, remote designer from concept to public launch: stakeholder interviews, competitor analysis, personas, user flows, wireframes and prototypes.",
    platforms: "iOS + Android",
    // TODO: team: "e.g. 1 designer, PM, 3 developers",
    decisions: [
      { title: "We chose one hero, one message and one bold CTA over stacked promotions", why: "because the hero and promotions competed for attention, so users couldn't decide what to do." },
      { title: "We chose icon + label navigation, locked to five tabs, over icon-only tabs", why: "because varied labels and icons slowed wayfinding." },
      { title: "We chose one language per section with a clear locale switch over mixed-language screens", why: "because mixed languages increased cognitive load." },
    ],
    tagline:
      "Clarity-first e-commerce — five clean tabs and one bold CTA per screen.",
    overview:
      "Brandi needed a mobile storefront for a market full of overloaded e-commerce apps. We started with a Double Diamond — a competitor audit across five regional players (Onelaty, Adidas, Ordary, Emaa, Ubuy), then narrowed to four sharp problem statements before designing a clarity-first home, a five-tab nav, and a three-step checkout. Every screen ships with one job and one bold CTA.",
    problem:
      "Users struggled to decide what to do on the home because the hero and promotions competed for attention. Navigation labels and icons varied, slowing wayfinding. Visual inconsistency and mixed languages increased cognitive load. Primary CTAs were not visually or positionally prioritized, hurting conversion.",
    solution:
      "Clarity-first home — one hero, one message, one bold CTA, one featured deals strip, one category grid. Unambiguous nav — icon + label, locked to five tabs (Home, Categories, Search, Favorites, Account). Consistent system — standardized deal cards, tighter brand palette, stronger heading hierarchy. Language discipline — single language per section with a clear locale switch. Conversion mechanic — sticky CTAs, three-step checkout, basic personalization.",
    process: [
      "Competitor audit across five regional e-commerce apps — Onelaty, Adidas, Ordary, Emaa, Ubuy",
      "Define — narrowed the audit into four sharp problem statements with measurable success criteria",
      "User flows — splash → onboarding → home, with branches for search, categories, brands, favorites, cart, login, signup, forgot-password and checkout",
      "Information architecture and low-fi wireframes for the clarity-first home and five-tab nav",
      "High-fidelity UI in the Brandi brand — standardized deal cards, sticky CTAs, three-step checkout",
      "Rapid A/B experiments — single hero vs stacked banners, icon-only vs icon+label nav, single-language vs mixed sections",
      "Implementation in four sprints — IA cleanup, visual system, sticky CTA + checkout + personalization, localization policy",
    ],
    outcomes: [
      "Live on Google Play and the App Store",
      "5-tab navigation, locked",
      "3-step checkout",
      "Single-hero home pattern",
    ],
    liveLinks: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.brandiiq.app",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/ae/app/brandi/id6754631038",
      },
    ],
    hero: {
      bg: "#F5B841",
      fg: "#2B1B3D",
      accent: "#2B1B3D",
      image: "/projects/brandi/cover.jpg",
      imageAspect: "16 / 9",
    },
    mockups: [
      { label: "Sign in", type: "phone", image: "/projects/brandi/signin.jpg" },
      { label: "Category", type: "phone", image: "/projects/brandi/category.jpg" },
      { label: "Favorites", type: "phone", image: "/projects/brandi/favorites.jpg" },
      { label: "Orders", type: "phone", image: "/projects/brandi/orders.jpg" },
      { label: "Notifications", type: "phone", image: "/projects/brandi/notifications.jpg" },
      { label: "My address", type: "phone", image: "/projects/brandi/address.jpg" },
      { label: "Refer a friend", type: "phone", image: "/projects/brandi/refer.jpg" },
      { label: "Edit profile", type: "phone", image: "/projects/brandi/edit-profile.jpg" },
      {
        label: "+ 33 more screens",
        type: "phone",
        image: "/projects/brandi/category.jpg",
        moreCount: 33,
      },
    ],
    artifacts: [
      {
        label: "User flow",
        caption:
          "End-to-end flow — search, categories, brands, favorites, login/signup, checkout and account",
        image: "/projects/brandi/user-flow.jpg",
        aspect: "2800 / 2165",
      },
      {
        label: "Double Diamond — process",
        caption:
          "Discover · Define · Develop · Deliver — competitor audit, problem statements, design directions and the four-sprint implementation plan",
        image: "/projects/brandi/process-double-diamond.jpg",
        aspect: "1800 / 2311",
      },
      {
        label: "Competitor audit",
        caption:
          "Five regional e-commerce apps reviewed — strengths, recurring UX issues, and the recommendations we built Brandi against",
        image: "/projects/brandi/audit-report.jpg",
        aspect: "1079 / 2490",
      },
    ],
  },
  {
    slug: "injaz",
    n: "04",
    name: "Injaz Educational Platform",
    client: "Injaz — منصة إنجاز التعليمية · Freelance",
    sector: "EdTech · Exam Prep",
    year: "2023 onward" /* TODO: confirm exact freelance dates */,
    status: "live",
    services: [
      "UI/UX Design",
      "Web + Mobile",
      "Arabic-first / RTL",
      "Design System",
    ],
    roleTitle: "Freelance designer",
    role:
      "Freelance designer. I designed the full Arabic-first / RTL experience across web and mobile — landing page, course catalogue, sign-up, subscription and the learner's library.",
    platforms: "Web + mobile",
    // TODO: team: "e.g. 1 designer, PM, 3 developers",
    decisions: [
      { title: "We chose to lead the landing page with the exam tracks over a general course catalogue", why: "because learners needed to find the right track fast, across many different exams." },
      { title: "We chose a calm sign-in, a step-by-step joining guide and real subscriber proof over a bare sign-up form", why: "because many students are anxious before a high-stakes test." },
      { title: "We chose one purple-and-gold system for web and mobile over separate designs per platform", why: "because learners needed to study on any device." },
    ],
    tagline:
      "Intensive exam prep for Saudi students and teachers — designed Arabic-first.",
    overview:
      "Injaz (منصة إنجاز التعليمية) is a Saudi exam-preparation platform that helps students and teachers pass the Kingdom's standardized tests — Qudurat, Tahsili, STEP, IELTS and the professional teaching licence. Behind 30+ years of teaching experience sit thousands of video lessons, compiled notes and practice exams. I designed the full Arabic-first / RTL experience across web and mobile — from the landing page and course catalogue to sign-up, subscription and the learner's library.",
    problem:
      "A huge library of courses, notes and exams had no home that felt as organised as the material. Learners needed to find the right track fast — across many different exams — understand what each course covered, subscribe with confidence and study on any device. All of it Arabic-first, RTL, and reassuring for students who are often anxious before a high-stakes test.",
    solution:
      "Designed a clear, category-first platform. The landing page leads with the exam tracks — Qudurat, Tahsili, IELTS, STEP, the professional licence — so learners self-select in seconds. Course cards show price, seats and enrolment at a glance. A calm split-screen sign-in, a step-by-step joining guide and social proof from real subscribers lower the barrier to starting. One confident purple-and-gold design system threads through web and mobile.",
    process: [
      "Mapped the exam tracks and course catalogue into a clear content model",
      "Information architecture for the landing page, catalogue, course and account",
      "Arabic-first / RTL wireframes across web + mobile",
      "High-fidelity UI in a purple-and-gold brand system",
      "Sign-up, subscription and joining flows designed end-to-end",
      "Supported the engineering team through launch",
    ],
    outcomes: [
      "Live web + mobile",
      "Arabic-first / RTL",
      "Multi-exam catalogue",
      "Full design system",
    ],
    liveLinks: [{ label: "injazedu.co", href: "https://injazedu.co/" }],
    hero: {
      bg: "#4B2A87",
      fg: "#F6EFFF",
      accent: "#F6B93B",
      image: "/projects/injaz/cover.jpg",
      imageAspect: "16 / 9",
    },
    mockups: [
      {
        label: "Course catalogue",
        type: "browser",
        image: "/projects/injaz/courses.jpg",
        aspect: "1556 / 790",
      },
      {
        label: "Exam tracks",
        type: "browser",
        image: "/projects/injaz/categories.jpg",
        aspect: "1556 / 790",
      },
      {
        label: "Sign in",
        type: "browser",
        image: "/projects/injaz/login.jpg",
        aspect: "1556 / 790",
      },
      {
        label: "How to join",
        type: "browser",
        image: "/projects/injaz/steps.jpg",
        aspect: "1556 / 790",
      },
      {
        label: "Trainers & testimonials",
        type: "browser",
        image: "/projects/injaz/trainers.jpg",
        aspect: "1556 / 790",
      },
    ],
  },
  {
    slug: "baba-guide",
    n: "05",
    name: "Baba Guide",
    client: "Alvatan Tours — Freelance",
    sector: "Travel & Tourism",
    year: "2023 — 2025",
    status: "case-study",
    services: [
      "UX Research",
      "Mobile App Design",
      "Admin Dashboard",
      "Design System",
    ],
    roleTitle: "Freelance designer",
    role:
      "Freelance designer for Alvatan Tours. I designed the mobile app and the web admin, and delivered the design system and full handoff.",
    platforms: "Mobile app + web admin",
    // TODO: team: "e.g. 1 designer, PM, 3 developers",
    decisions: [
      { title: "We chose one app for every sector over separate apps per service", why: "because tourists were juggling a dozen disconnected apps to plan a single trip." },
      { title: "We chose a paired admin dashboard over leaving operators to manage listings elsewhere", why: "because Alvatan Tours had no unified way to publish and manage its inventory." },
      { title: "We chose calm typography and large tap targets over denser layouts", why: "because they hold up for stressed, on-the-go travelers." },
    ],
    tagline:
      "Discover, plan and go — one travel companion for tours, restaurants, shopping, and rides.",
    overview:
      "Baba Guide is designed as a single travel companion that unifies the fragmented tourist journey. Users pick a language, country and city on first open, then browse tours, restaurants, shopping, rent-a-car, chauffeur services and subway tickets in one place. Each listing shows price, availability, reviews and offers. A full admin dashboard lets the Alvatan Tours team manage countries, cities, companies, tours, chauffeurs, subway routes and users. Delivered as a complete design system covering 60+ mobile screens and a 15-screen web admin.",
    problem:
      "Tourists in Turkey juggle a dozen disconnected apps to plan a single trip — one for tours, another for transport, a third for restaurants, another for shopping. Listings are scattered, prices are opaque, and reviews live on separate platforms. Operators like Alvatan Tours had no unified way to publish their inventory and manage it.",
    solution:
      "One mobile app covering discovery, booking and reviews across every sector. A paired admin dashboard gives operators a single source of truth for their catalog. The design system threads a warm ochre brand through every surface, with calm typography and large tap targets that hold up for stressed, on-the-go travelers.",
    process: [
      "Stakeholder workshops with Alvatan Tours to map every sector and role",
      "Competitive audit of travel, transport and local-services apps in Turkey",
      "Information architecture for the mobile app (60+ screens) and admin (15+ views)",
      "Wireframes → high-fidelity UI in a single shared design system",
      "Iterative reviews with the client through a shipped Figma prototype",
      "Complete handoff — spec, tokens, components and screen-by-screen notes",
    ],
    outcomes: [
      "60+ mobile screens",
      "15+ admin views",
      "Unified design system",
      "Full design handoff",
    ],
    hero: {
      bg: "#FBF7F0",
      fg: "#2B1B3D",
      accent: "#F5B841",
      image: "/projects/baba-guide/cover.jpg",
      imageAspect: "16 / 9",
    },
    mockups: [
      { label: "Home", type: "phone", image: "/projects/baba-guide/home.png" },
      { label: "Search", type: "phone", image: "/projects/baba-guide/search.png" },
      {
        label: "Filters",
        type: "phone",
        image: "/projects/baba-guide/search-filters.png",
      },
      { label: "Map", type: "phone", image: "/projects/baba-guide/map.png" },
      {
        label: "Tour place",
        type: "phone",
        image: "/projects/baba-guide/tour-place.png",
      },
      {
        label: "Restaurant",
        type: "phone",
        image: "/projects/baba-guide/restaurant.png",
      },
      { label: "Reviews", type: "phone", image: "/projects/baba-guide/reviews.png" },
      { label: "Offers", type: "phone", image: "/projects/baba-guide/offers.png" },
      {
        label: "+ 60 more mobile screens",
        type: "phone",
        image: "/projects/baba-guide/home.png",
        moreCount: 60,
      },
      {
        label: "Admin — Admins",
        type: "browser",
        image: "/projects/baba-guide/admin-admins.png",
        aspect: "1024 / 768",
      },
      {
        label: "Admin — Users",
        type: "browser",
        image: "/projects/baba-guide/admin-users.png",
        aspect: "1024 / 768",
      },
      {
        label: "Admin — Cities",
        type: "browser",
        image: "/projects/baba-guide/admin-cities.png",
        aspect: "1024 / 768",
      },
      {
        label: "Admin — Companies",
        type: "browser",
        image: "/projects/baba-guide/admin-companies.png",
        aspect: "1024 / 768",
      },
      {
        label: "Admin — Tours",
        type: "browser",
        image: "/projects/baba-guide/admin-tour.png",
        aspect: "1024 / 768",
      },
      {
        label: "+ 15 more dashboard views",
        type: "browser",
        image: "/projects/baba-guide/admin-cities.png",
        aspect: "1024 / 768",
        moreCount: 15,
      },
    ],
  },
  {
    slug: "bayt-alonoutha",
    n: "06",
    name: "Bayt Al-Onoutha — wellness membership app",
    client: "بيت الأنوثة · House of Femininity · with Roma",
    sector: "Women's Wellness · Membership Platform",
    year: "2026",
    status: "live",
    services: [
      "UI/UX Design",
      "Web Platform",
      "Arabic-first / RTL",
      "Design System",
    ],
    roleTitle: "Product designer · with Roma",
    role:
      "Designed the full product with the Roma team — onboarding, browsing, video player, subscription tiers, wallet and account.",
    platforms: "Web + mobile",
    // TODO: team: "e.g. 1 designer, PM, 3 developers",
    decisions: [
      { title: "We chose to organise the library into six clear content wings over one long list of courses", why: "because members needed to discover courses across many themes." },
      { title: "We chose a calm, rose-toned design system over a busier, content-heavy look", why: "because the platform could never feel clinical or overwhelming." },
      { title: "We chose to keep subscription tiers, wallet and profile in one place over separate account areas", why: "because members needed to subscribe with confidence." },
    ],
    tagline: "Everything that supports you to be — you.",
    overview:
      "Bayt Al-Onoutha (House of Femininity) is a women's wellness and self-development platform, designed with Roma. Members move through six themed 'wings' of video courses, join live coaching sessions, follow a daily emotional-fitness practice, and connect through a private community. The whole experience is Arabic-first and RTL, wrapped in a calm rose-and-cream brand. I designed the full product — from onboarding and browsing to the video player, subscription tiers, wallet and account.",
    problem:
      "A rich library of content and coaching had no home that felt as warm as the material itself. Members needed to discover courses across many themes, subscribe with confidence, watch on any device, and follow their own journey — without the platform ever feeling clinical or overwhelming. All of it Arabic-first, RTL, on both web and mobile.",
    solution:
      "Designed a complete Arabic-first platform around six clear content wings. A gentle onboarding and sign-in flow, a browsing experience that scans fast, a focused video player, transparent subscription tiers, and a wallet and profile that keep everything in one place. One calm, rose-toned design system threads through every screen — logged-in and guest alike.",
    process: [
      "Mapped the content model — six wings, courses, live sessions and monthly trends",
      "Information architecture for members and guests across web + mobile",
      "Arabic-first / RTL wireframes for onboarding, browsing, player and account",
      "High-fidelity UI in a rose-and-cream design system with reusable components",
      "Subscription, wallet and payment flows designed end-to-end",
      "Built alongside the Roma team through to the live product",
    ],
    outcomes: [
      "Live in Arabic",
      "Web + mobile, RTL",
      "Full design system",
      "Six content wings",
    ],
    liveLinks: [
      { label: "beitalonoutha.com", href: "https://beitalonoutha.com/ar" },
    ],
    hero: {
      bg: "#FBF4EF",
      fg: "#5B2B40",
      accent: "#C85F7E",
      image: "/projects/bayt-alonoutha/cover.jpg",
      imageAspect: "16 / 9",
    },
    mockups: [
      {
        label: "Sign in",
        type: "browser",
        image: "/projects/bayt-alonoutha/signin.jpg",
        aspect: "1440 / 792",
      },
      {
        label: "Video player",
        type: "browser",
        image: "/projects/bayt-alonoutha/player.jpg",
        aspect: "1440 / 822",
      },
      {
        label: "Profile — overview",
        type: "browser",
        image: "/projects/bayt-alonoutha/profile.jpg",
        aspect: "1440 / 1059",
      },
      {
        label: "Cart",
        type: "browser",
        image: "/projects/bayt-alonoutha/cart.jpg",
        aspect: "1440 / 1024",
      },
      {
        label: "Payments & subscriptions",
        type: "browser",
        image: "/projects/bayt-alonoutha/payments.jpg",
        aspect: "1440 / 1032",
      },
      {
        label: "Wallet dashboard",
        type: "browser",
        image: "/projects/bayt-alonoutha/wallet.jpg",
        aspect: "1440 / 1082",
      },
      {
        label: "+ 40 more screens",
        type: "browser",
        image: "/projects/bayt-alonoutha/player.jpg",
        aspect: "1440 / 822",
        moreCount: 40,
      },
    ],
  },
  {
    slug: "edu-xspace",
    n: "07",
    name: "Edu-Xspace",
    client: "E-learning Marketplace",
    sector: "EdTech · Mobile App",
    year: "2026",
    status: "case-study",
    services: [
      "UX Research",
      "Mobile App Design",
      "Design System",
      "EN + Arabic (RTL)",
    ],
    roleTitle: "Product designer",
    role:
      "Designed both sides of the app — the student store and the teacher studio — in English and Arabic (RTL) on one design system.",
    platforms: "Mobile app",
    // TODO: team: "e.g. 1 designer, PM, 3 developers",
    decisions: [
      { title: "We chose one app with two modes over separate student and teacher apps", why: "because the product had to serve both audiences without splitting into two disjointed apps." },
      { title: "We chose to design every flow twice, in English and Arabic RTL, over adding Arabic later", why: "because Arabic parity could not be an afterthought." },
    ],
    links: [
      { label: "Behance case study", href: "https://www.behance.net/gallery/257770855/Edu-Xspace-E-learning-Marketplace-App" },
    ],
    tagline: "Learn anything, anytime, anywhere — teachers publish, students learn.",
    overview:
      "Edu-Xspace is a two-sided learning marketplace built as one mobile app. Students browse courses, books and booklets, buy them, then watch lessons and read PDFs in-app or book live sessions. Teachers get a full studio to create courses and books, go live, manage their catalog and track earnings. Every flow is designed twice — English and Arabic (RTL) — on one shared design system spanning 50+ screens.",
    problem:
      "Two very different audiences share one app. Learners want to discover and start fast; instructors need real tools to publish content and get paid. The challenge was to serve both without the product splitting into two disjointed apps — and to deliver full Arabic / RTL parity, not an afterthought.",
    solution:
      "One design system, two clear modes. A calm student store — browse, course and book detail, cart, checkout, lesson player and PDF reader, profile — sits alongside a teacher studio for creating courses and books, going live, managing the catalog, and tracking earnings and reviews. Shared components, a consistent bottom nav and a confident violet brand hold it together, mirrored fully for Arabic RTL.",
    process: [
      "Mapped both journeys — student (discover → buy → learn) and teacher (create → publish → earn)",
      "Authentication with a role split for students and teachers",
      "Information architecture for the store, the player/reader and the teacher studio",
      "Wireframes → high-fidelity UI on a single shared design system",
      "Built full English + Arabic (RTL) parity across every screen",
      "Handoff with components, tokens and screen-by-screen notes",
    ],
    outcomes: [
      "50+ screens",
      "Student + teacher modes",
      "EN + Arabic (RTL)",
      "Full design system",
    ],
    hero: {
      bg: "#6D28D9",
      fg: "#F5F1FF",
      accent: "#C4B5FD",
      image: "/projects/edu-xspace/cover.jpg",
      imageAspect: "1600 / 1126",
    },
    mockups: [
      { label: "Onboarding", type: "phone", image: "/projects/edu-xspace/onboarding.jpg" },
      { label: "Home", type: "phone", image: "/projects/edu-xspace/home.jpg" },
      { label: "Course detail", type: "phone", image: "/projects/edu-xspace/course-detail.jpg" },
      { label: "Lesson player", type: "phone", image: "/projects/edu-xspace/player.jpg" },
      { label: "Checkout", type: "phone", image: "/projects/edu-xspace/checkout.jpg" },
      { label: "Profile", type: "phone", image: "/projects/edu-xspace/profile.jpg" },
      { label: "Teacher dashboard", type: "phone", image: "/projects/edu-xspace/teacher-dashboard.jpg" },
      { label: "Create course", type: "phone", image: "/projects/edu-xspace/create-course.jpg" },
      { label: "Teacher earnings", type: "phone", image: "/projects/edu-xspace/earnings.jpg" },
      {
        label: "+ 40 more screens",
        type: "phone",
        image: "/projects/edu-xspace/home.jpg",
        moreCount: 40,
      },
    ],
  },
  {
    slug: "hiring-platform",
    n: "08",
    name: "ISiRA",
    client: "Hiring Platform · B2B + B2C",
    sector: "HR Tech · Recruitment",
    year: "2026",
    status: "case-study",
    services: [
      "UI/UX Design",
      "Mobile App Design",
      "Voice-first UX",
      "Design System",
    ],
    roleTitle: "Product designer",
    role:
      "Designed the candidate app with its voice-first onboarding, and the company dashboard and app, on one mobile design system.",
    platforms: "Mobile app + web dashboard",
    // TODO: team: "e.g. 1 designer, PM, 3 developers",
    decisions: [
      { title: "We chose voice-first onboarding over forms", why: "because candidates dropped off while retyping their whole life into forms on a phone." },
      { title: "We chose to let candidates confirm an AI-built profile over writing one from scratch", why: "because hand-built profiles came out thin and generic." },
      { title: "We chose a clear consent step before candidates become discoverable over publishing profiles automatically", why: "because candidates had to feel like people, not rows in a database." },
    ],
    links: [
      { label: "Behance case study", href: "https://www.behance.net/gallery/257972955/ISiRA-Voice-First-Hiring-Platform-UXUI-Case-Study" },
    ],
    tagline: "Get discovered by great companies — build your profile with your voice.",
    overview:
      "ISiRA is a hiring platform that connects candidates with companies. It serves two sides: a candidate mobile app whose hook is voice, and a company dashboard and app for finding and unlocking talent. Instead of filling endless forms, you record a 30–60 second voice intro and the app builds your profile automatically from what you say. You confirm the details across a few quick steps, add your CV and documents, then publish and get discovered by great companies. On the company side, hiring teams filter the talent pool with a live candidate count, see a masked preview of matches, buy a bundle and unlock the profiles they want — then contact, export and hire. Candidates choose when to become discoverable, through a clear consent step.",
    problem:
      "Job-seeking starts with the most tedious step imaginable — retyping your whole life into forms, on a phone. Candidates drop off before they are ever seen, and the profiles that do get built come out thin and generic. The challenge was to make building a rich, human profile feel effortless — and to make candidates feel like people, not rows in a database.",
    solution:
      "A voice-first onboarding. You talk for under a minute; the app transcribes and structures a full profile — who you are, your experience, skills and preferences — which you simply confirm and refine. Documents and a review-and-publish step round it out. A calm, confident green system with big targets and clear progress keeps the whole flow feeling quick and human. For companies, one loop — filter, live count, buy, contact — runs through a web dashboard and a mobile app, with names and contacts hidden until purchase.",
    process: [
      "Mapped the candidate journey — from first open to a published, discoverable profile",
      "Designed the signature voice-first builder (record → AI-built profile → confirm)",
      "Broke profile-building into short confirm steps — personal, background, skills, preferences",
      "Documents, review-and-publish, and the finished profile home",
      "Company side: sign-up, recommended bundle, search with live count, purchases and export — on web and mobile",
      "High-fidelity UI on a reusable mobile design system (8pt grid, UI kit)",
      "Handoff with components, tokens and screen notes",
    ],
    outcomes: [
      "Voice-first onboarding",
      "Auto-built candidate profile",
      "Mobile design system",
      "B2B + B2C platform",
    ],
    hero: {
      bg: "#2E4A2C",
      fg: "#EEF3EA",
      accent: "#9DBE93",
      image: "/projects/hiring-platform/cover.jpg",
      imageAspect: "1600 / 1126",
    },
    mockups: [
      { label: "Splash", type: "phone", image: "/projects/hiring-platform/splash.jpg" },
      { label: "Sign up", type: "phone", image: "/projects/hiring-platform/signup.jpg" },
      { label: "Record voice intro", type: "phone", image: "/projects/hiring-platform/record-voice.jpg" },
      { label: "Profile built from voice", type: "phone", image: "/projects/hiring-platform/profile-built.jpg" },
      { label: "Confirm skills", type: "phone", image: "/projects/hiring-platform/confirm-skills.jpg" },
      { label: "Confirm preferences", type: "phone", image: "/projects/hiring-platform/confirm-preferences.jpg" },
      { label: "Documents", type: "phone", image: "/projects/hiring-platform/documents.jpg" },
      { label: "Review & publish", type: "phone", image: "/projects/hiring-platform/review-publish.jpg" },
      { label: "Profile home", type: "phone", image: "/projects/hiring-platform/profile-home.jpg" },
      { label: "Company app — search", type: "phone", image: "/projects/hiring-platform/c-search.jpg" },
      { label: "Company app — masked results", type: "phone", image: "/projects/hiring-platform/c-results.jpg" },
      { label: "Company app — candidate profile", type: "phone", image: "/projects/hiring-platform/c-candidate.jpg" },
      { label: "Company dashboard — overview", type: "browser", image: "/projects/hiring-platform/db-overview.jpg", aspect: "1117 / 795" },
      { label: "Company dashboard — search & live count", type: "browser", image: "/projects/hiring-platform/db-search.jpg", aspect: "1117 / 795" },
      { label: "Company dashboard — purchased candidates", type: "browser", image: "/projects/hiring-platform/db-purchased.jpg", aspect: "1117 / 795" },
      {
        label: "+ 30 more screens",
        type: "phone",
        image: "/projects/hiring-platform/profile-home.jpg",
        moreCount: 30,
      },
    ],
  },
  {
    slug: "mtn-payment",
    n: "09",
    name: "mtnPayment & MTN Wallet",
    client: "MTN Institute — Roma MPH",
    sector: "Fintech · Payments & Wallet",
    year: "2024 — 2025",
    status: "live",
    services: [
      "UX Research",
      "Product Design",
      "Web + Mobile",
      "Arabic-first / RTL",
    ],
    roleTitle: "Product designer",
    role:
      "Designed the four-step checkout, the approval workflow for sales and accounting, and MTN Wallet — a virtual wallet for cross-platform payments and personal finance tracking — in Arabic and English, on desktop and mobile.",
    platforms: "Web + mobile",
    // TODO: team: "e.g. 1 designer, PM, 3 developers",
    decisions: [
      { title: "We chose a four-step checkout over explaining terms in chat", why: "because installment terms and bank details sent over chat felt unsafe and slow for clients." },
      { title: "We chose one approval workflow with a clear status over receipts in different channels", why: "because sales had no single status to check and accounting tracked installment schedules by hand." },
    ],
    outcomeNote:
      "Part of Ahmed's MTN work, where the two main platforms saw a 30% increase in sales and 94% user satisfaction.",
    tagline: "One secure checkout — pay in full, by transfer or in installments.",
    overview:
      "mtnPayment is the payment layer behind MTN's learning and wellness platforms. It takes a client from their cart to a confirmed payment in four steps — in Arabic or English, on desktop or mobile — whether they pay in full, by bank transfer or in installments. After the checkout, we released MTN Wallet: a separate service added to every system and linked to the payment solution, where learners top up once, pay for courses and installments from their balance, and always see what they owe.",
    problem:
      "Installment terms and bank details were explained over chat, which felt unsafe and slow for clients. Sales received receipts in different channels with no single status to check, and accounting tracked installment schedules by hand — so missed payments were easy to miss. A payment touches three people, and each one saw a different problem.",
    solution:
      "A four-step checkout — cart, details, payment, confirmation — with a plan picker that shows the monthly amount on every option, bank details and receipt upload on the same screen, and fees shown before the pay button. Every payment enters an approval workflow with a clear status for sales and accounting. MTN Wallet builds on it: balance and debt side by side, top-up by card (Stripe) or bank transfer, overdue installments highlighted with their pay button, and a debt alert that explains why without blocking access to courses.",
    process: [
      "Stakeholder sessions to align on the payment options the business supports and what sales and accounting need to approve",
      "Mapped the journey for clients, sales and accounting; reviewed how local payment providers present transfers and installments",
      "User flows for the four-step checkout and the approval workflow",
      "Wireframes → high-fidelity UI on the shared Roma MPH design system",
      "Full Arabic RTL version of every screen, plus a mobile layout with the summary first",
      "Extended the checkout into MTN Wallet — balance, debt, top-up and transaction history",
    ],
    outcomes: [
      "One tracked payment flow",
      "Installments made clear",
      "Arabic RTL + mobile",
      "MTN Wallet released",
    ],
    liveLinks: [
      { label: "mtnpayment.com", href: "https://www.mtnpayment.com/en" },
      { label: "mtninstitute.net", href: "https://mtninstitute.net/ar" },
    ],
    hero: {
      bg: "#0F2A1C",
      fg: "#EAF6EF",
      accent: "#2BC275",
      image: "/projects/mtn-payment/cover.jpg",
      imageAspect: "16 / 9",
    },
    mockups: [
      {
        label: "Checkout — Arabic RTL",
        type: "browser",
        image: "/projects/mtn-payment/checkout-ar.jpg",
        aspect: "1436 / 930",
      },
      {
        label: "Bank transfer & receipt upload",
        type: "browser",
        image: "/projects/mtn-payment/transfer.jpg",
        aspect: "1128 / 908",
      },
      {
        label: "Installment plan",
        type: "browser",
        image: "/projects/mtn-payment/installments.jpg",
        aspect: "1128 / 900",
      },
      {
        label: "Mobile — choose a plan",
        type: "phone",
        image: "/projects/mtn-payment/mobile-plan.jpg",
      },
      {
        label: "MTN Wallet — dashboard",
        type: "browser",
        image: "/projects/mtn-payment/wallet.jpg",
        aspect: "2328 / 1352",
      },
      {
        label: "Wallet — top up",
        type: "browser",
        image: "/projects/mtn-payment/top-up.jpg",
        aspect: "1128 / 1008",
      },
      {
        label: "Wallet — debt alert",
        type: "browser",
        image: "/projects/mtn-payment/debt-alert.jpg",
        aspect: "1128 / 1008",
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
