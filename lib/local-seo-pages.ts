/**
 * Keyword-targeted local landing pages (Bangalore / Electronic City).
 * Each page targets one primary keyword cluster with unique copy, FAQs and schema.
 * Add a new entry here + a tiny route file in app/<slug>/page.tsx to publish another page.
 */
import { business } from "./business";

export type LocalSeoPage = {
  slug: string;
  primaryKeyword: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  serviceType: string;
  eyebrow: string;
  h1: string;
  intro: string;
  about: { heading: string; paragraphs: string[] };
  services: { title: string; description: string; href: string }[];
  reasons: { title: string; description: string }[];
  process?: { title: string; description: string }[];
  areas: string[];
  faqs: { question: string; answer: string }[];
  ctaHeading: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
};

const commonAreas = [
  "Electronic City Phase 1",
  "Electronic City Phase 2",
  "BTM Layout",
  "Konappana Agrahara",
  "Bommanahalli",
  "HSR Layout",
  "Koramangala",
  "Hosur Road",
  "Silk Board",
  "Jayanagar",
  "JP Nagar",
  "Bannerghatta Road",
  "Sarjapur Road",
  "Whitefield",
  "Marathahalli",
  "Indiranagar",
];

const contactFaq = {
  question: "How do I get a quote from Bizsun Creative?",
  answer: `Call ${business.phoneDisplay}, email ${business.email}, or fill the Get Started form on our website. We usually respond within one business day with a free consultation and a clear proposal.`,
};

const locationFaq = {
  question: "Where is your office in Bangalore?",
  answer: `Our office is at ${business.addressDisplay} — on Hosur Main Road, a short drive from Electronic City and Silk Board. Visiting hours: ${business.openingHoursDisplay}.`,
};

export const localSeoPages: Record<string, LocalSeoPage> = {
  "it-company-in-bangalore": {
    slug: "it-company-in-bangalore",
    primaryKeyword: "IT company in Bangalore",
    metaTitle: "Top IT Company in Bangalore | Software, Web & Digital | Bizsun Creative",
    metaDescription:
      "Looking for a top IT company in Bangalore? Bizsun Creative builds custom software, websites, mobile apps & digital marketing for businesses across Bengaluru. Free consultation.",
    keywords: [
      "IT company in Bangalore",
      "top IT company in Bangalore",
      "best IT company in Bangalore",
      "top 10 IT companies in Bangalore",
      "IT services company in Bengaluru",
      "IT solutions company Bangalore",
      "software and IT company Bangalore",
      "IT company for startups in Bangalore",
    ],
    serviceType: "IT Services & Software Development",
    eyebrow: "Bengaluru · Hosur Road · Near Electronic City",
    h1: "Top IT Company in Bangalore for Growing Businesses",
    intro:
      "Bizsun Creative is a full-service IT company in Bangalore that helps startups, SMEs and established brands build software, websites, apps and digital marketing systems that actually drive revenue — all under one roof.",
    about: {
      heading: "A Bangalore IT company that combines technology and growth",
      paragraphs: [
        "Most businesses in Bengaluru work with one vendor for development, another for design and a third for marketing. That creates delays, gaps and wasted budget. As an integrated IT services company in Bangalore, we bring software engineering, UI/UX, branding and performance marketing into a single team with one point of contact.",
        "With 150+ projects delivered for 80+ clients over 7+ years, our team understands what it takes to move from idea to launch — and from launch to consistent leads. Whether you are a funded startup in Koramangala, a manufacturer near Electronic City or a retail brand in Jayanagar, we plan technology around your business goals, not the other way round.",
      ],
    },
    services: [
      { title: "Custom Software Development", description: "ERP, CRM, portals and internal tools built for how your team works.", href: "/software" },
      { title: "Website Development", description: "Fast, SEO-ready websites on Next.js, React and WordPress.", href: "/app-web-development" },
      { title: "Mobile App Development", description: "Android, iOS and cross-platform apps with Flutter / React Native.", href: "/app-web-development" },
      { title: "Digital Marketing & SEO", description: "Rank on Google, run ads and generate qualified leads.", href: "/digital" },
      { title: "Automation & CRM", description: "Automate sales, marketing and operations workflows.", href: "/automation" },
      { title: "Analytics & Dashboards", description: "Real-time reporting and BI to make data-driven decisions.", href: "/analytics" },
    ],
    reasons: [
      { title: "One team, end to end", description: "Strategy, design, development and marketing handled together — no hand-off gaps." },
      { title: "Local Bangalore team", description: "Meet us in person at our Hosur Road office near Electronic City." },
      { title: "Transparent pricing", description: "Clear scope, milestones and fixed quotes before work starts." },
      { title: "Built to scale", description: "Modern stacks, clean code and documentation so your product can grow." },
      { title: "Business-first thinking", description: "Every feature is tied to leads, sales or efficiency — not vanity." },
      { title: "Ongoing support", description: "Maintenance, hosting, security updates and growth after launch." },
    ],
    process: [
      { title: "Discovery call", description: "We understand your business, users and goals." },
      { title: "Plan & proposal", description: "Scope, timeline, tech stack and a fixed quote." },
      { title: "Design & build", description: "Agile sprints with regular demos and feedback." },
      { title: "Launch & grow", description: "Go live, then optimise with data and marketing." },
    ],
    areas: commonAreas,
    faqs: [
      {
        question: "Why is Bizsun Creative considered one of the top IT companies in Bangalore for SMEs?",
        answer:
          "We combine software development, web and app development, branding and digital marketing in one team. Clients get a single accountable partner, faster delivery and technology that is directly connected to lead generation and growth.",
      },
      {
        question: "What IT services do you provide in Bangalore?",
        answer:
          "Custom software, website development, Android and iOS apps, UI/UX design, SEO, Google & Meta ads, social media marketing, CRM implementation, business automation and analytics dashboards.",
      },
      {
        question: "Do you work with startups and small businesses?",
        answer:
          "Yes. A large part of our work is with startups and growing SMEs in Bengaluru. We offer MVP development and phased plans so you can launch quickly within your budget.",
      },
      {
        question: "How much does it cost to hire an IT company in Bangalore?",
        answer:
          "It depends on scope. A business website typically starts from a few tens of thousands of rupees, while custom software and apps are quoted per project after a discovery call. We always share a fixed, itemised quote before starting.",
      },
      locationFaq,
      contactFaq,
    ],
    ctaHeading: "Looking for a reliable IT company in Bangalore?",
    primaryCta: { label: "Get a Free Consultation", href: "/get-started" },
    secondaryCta: { label: "Talk to Our Team", href: "/contact" },
  },

  "it-company-in-electronic-city": {
    slug: "it-company-in-electronic-city",
    primaryKeyword: "IT company in Electronic City",
    metaTitle: "IT Company in Electronic City, Bangalore | Software & Web | Bizsun Creative",
    metaDescription:
      "IT company in Electronic City, Bangalore. Bizsun Creative offers software development, website & app development and digital marketing for businesses in Electronic City Phase 1 & 2.",
    keywords: [
      "IT company in Electronic City",
      "IT companies in Electronic City Bangalore",
      "software company in Electronic City",
      "IT company near Electronic City",
      "web development company in Electronic City",
      "IT services Electronic City Phase 1",
      "IT company Electronic City Phase 2",
      "IT company on Hosur Road Bangalore",
    ],
    serviceType: "IT Services, Software & Web Development",
    eyebrow: "Electronic City · Hosur Road · Bengaluru",
    h1: "IT Company in Electronic City, Bangalore",
    intro:
      "Bizsun Creative is an IT company serving Electronic City Phase 1, Phase 2 and the Hosur Road corridor. From software and websites to apps and digital marketing, we help local businesses go digital and grow faster.",
    about: {
      heading: "Your neighbourhood technology partner near Electronic City",
      paragraphs: [
        "Electronic City is one of India's biggest technology hubs — home to large IT parks, manufacturing units, startups, schools, clinics and retail businesses. Yet many of these businesses still struggle to find an IT partner who is close by, responsive and affordable. That is exactly the gap we fill.",
        "Our office on Hosur Main Road is a short drive from Electronic City, so we can meet you in person, run workshops at your site and support you quickly when something needs attention. We build custom software, business websites, mobile apps and run SEO and ads campaigns for companies across Electronic City, Bommanahalli, Hosa Road, Hebbagodi and Chandapura.",
      ],
    },
    services: [
      { title: "Software Development", description: "Custom business software, ERPs, inventory and billing systems.", href: "/software" },
      { title: "Website Design & Development", description: "Corporate websites, e-commerce stores and landing pages.", href: "/app-web-development" },
      { title: "Mobile Apps", description: "Android and iOS apps for customers, staff and field teams.", href: "/app-web-development" },
      { title: "SEO & Google Ads", description: "Get found by customers searching in Electronic City and Bangalore.", href: "/digital" },
      { title: "CRM & Automation", description: "Automate leads, follow-ups, invoicing and reporting.", href: "/automation" },
      { title: "Branding & Creatives", description: "Logos, brand identity and marketing creatives.", href: "/branding" },
    ],
    reasons: [
      { title: "Minutes from Electronic City", description: "Quick in-person meetings and on-site support along Hosur Road." },
      { title: "Industry experience", description: "Manufacturing, healthcare, education, e-commerce and services." },
      { title: "Affordable for SMEs", description: "Plans built for small and mid-sized local businesses." },
      { title: "Full digital stack", description: "Development, design and marketing — one accountable team." },
    ],
    process: [
      { title: "Free site visit / call", description: "We understand your workflow and goals." },
      { title: "Solution blueprint", description: "Recommended features, tech and timeline." },
      { title: "Development", description: "Built in sprints with weekly demos." },
      { title: "Training & support", description: "Team onboarding and ongoing maintenance." },
    ],
    areas: [
      "Electronic City Phase 1",
      "Electronic City Phase 2",
      "Hosa Road",
      "Hebbagodi",
      "Chandapura",
      "Bommasandra",
      "Neeladri Nagar",
      "Doddathoguru",
      "Bommanahalli",
      "Konappana Agrahara",
      "Singasandra",
      "Kudlu Gate",
    ],
    faqs: [
      {
        question: "Is Bizsun Creative located in Electronic City?",
        answer: `We are located on Hosur Main Road near Electronic City (${business.address.postalCode}), a short drive from Electronic City Phase 1 and Phase 2. We regularly meet clients in person across the Electronic City area.`,
      },
      {
        question: "What kind of businesses in Electronic City do you work with?",
        answer:
          "Startups, manufacturing and industrial units, clinics and hospitals, schools and coaching centres, real estate, restaurants, retail and IT service providers.",
      },
      {
        question: "Can you build custom software for my factory or office in Electronic City?",
        answer:
          "Yes. We build inventory, production tracking, billing, HR and CRM systems tailored to your processes, with web and mobile access for your team.",
      },
      {
        question: "Do you provide website maintenance and support?",
        answer: "Yes. We offer monthly maintenance plans covering updates, backups, security, hosting and content changes.",
      },
      contactFaq,
    ],
    ctaHeading: "Need an IT partner close to Electronic City?",
    primaryCta: { label: "Book a Free Consultation", href: "/get-started" },
    secondaryCta: { label: "Get Directions", href: "/contact" },
  },

  "digital-marketing-company-in-bangalore": {
    slug: "digital-marketing-company-in-bangalore",
    primaryKeyword: "digital marketing company in Bangalore",
    metaTitle: "Digital Marketing Company in Bangalore | SEO, Ads & Social | Bizsun Creative",
    metaDescription:
      "Result-driven digital marketing company in Bangalore. SEO, Google Ads, Meta ads, social media marketing & lead generation for Bengaluru businesses. Get a free marketing audit.",
    keywords: [
      "digital marketing company in Bangalore",
      "best digital marketing company in Bangalore",
      "top digital marketing companies in Bangalore",
      "digital marketing services in Bangalore",
      "online marketing company Bengaluru",
      "performance marketing agency Bangalore",
      "lead generation company in Bangalore",
      "Google Ads agency Bangalore",
      "social media marketing company in Bangalore",
    ],
    serviceType: "Digital Marketing, SEO & Performance Marketing",
    eyebrow: "SEO · Google Ads · Social Media · Bengaluru",
    h1: "Digital Marketing Company in Bangalore That Delivers Leads",
    intro:
      "Bizsun Creative is a performance-focused digital marketing company in Bangalore. We help businesses rank on Google, run profitable ads and turn social media into a steady source of enquiries and sales.",
    about: {
      heading: "Digital marketing built around measurable results",
      paragraphs: [
        "Bengaluru is one of the most competitive markets in India. Customers compare options online before they call, so your visibility on Google, Instagram and Facebook directly decides how many enquiries you get. We build complete digital marketing systems — not just posts or one-off campaigns.",
        "Our team handles strategy, content, creatives, ad management, landing pages and tracking together. Every campaign is set up with conversion tracking and clear reporting, so you always know your cost per lead and return on ad spend.",
      ],
    },
    services: [
      { title: "Search Engine Optimisation (SEO)", description: "Local SEO, on-page, technical SEO and content to rank in Bangalore.", href: "/digital" },
      { title: "Google Ads (PPC)", description: "Search, display and YouTube ads optimised for leads.", href: "/digital" },
      { title: "Meta Ads (Facebook & Instagram)", description: "Lead-gen and sales campaigns with high-converting creatives.", href: "/digital" },
      { title: "Social Media Marketing", description: "Content calendars, reels, design and community management.", href: "/digital" },
      { title: "Landing Pages & CRO", description: "High-converting landing pages and conversion optimisation.", href: "/analytics" },
      { title: "Email & Marketing Automation", description: "Nurture leads automatically with email and WhatsApp flows.", href: "/automation" },
    ],
    reasons: [
      { title: "ROI-first approach", description: "We track cost per lead and revenue, not just likes and impressions." },
      { title: "In-house creative team", description: "Designers and video editors produce ad creatives fast." },
      { title: "Transparent reporting", description: "Monthly reports and dashboards you can understand." },
      { title: "Local market knowledge", description: "We know how Bangalore customers search and buy." },
      { title: "Full-funnel execution", description: "From ads to landing page to CRM follow-up." },
      { title: "No long lock-ins", description: "Flexible monthly plans that grow with your results." },
    ],
    process: [
      { title: "Free audit", description: "We review your website, SEO, ads and competitors." },
      { title: "Strategy", description: "Channels, budgets, targeting and KPIs." },
      { title: "Launch", description: "Campaigns, content and tracking go live." },
      { title: "Optimise & scale", description: "Weekly optimisation and monthly reporting." },
    ],
    areas: commonAreas,
    faqs: [
      {
        question: "What makes Bizsun Creative a good digital marketing company in Bangalore?",
        answer:
          "We combine SEO, paid ads, social media, creatives and web development in one team, and we measure success by leads and revenue. You get one accountable partner and transparent reporting.",
      },
      {
        question: "How much do digital marketing services cost in Bangalore?",
        answer:
          "Our monthly retainers depend on channels and scope — for example SEO only, social media only, or a full-funnel package. Ad spend is paid directly to Google/Meta. We share a clear proposal after a free audit.",
      },
      {
        question: "How long does SEO take to show results?",
        answer:
          "Local SEO improvements often show in 6–12 weeks, while competitive keywords usually take 3–6 months of consistent work. Paid ads can start generating leads within days.",
      },
      {
        question: "Do you run Google Ads and Instagram ads for local businesses?",
        answer:
          "Yes. We run location-targeted Google Search, Performance Max, Facebook and Instagram campaigns for clinics, real estate, education, restaurants, retail and B2B companies.",
      },
      contactFaq,
    ],
    ctaHeading: "Want more leads from Google and social media?",
    primaryCta: { label: "Get a Free Marketing Audit", href: "/get-started" },
    secondaryCta: { label: "See Digital Services", href: "/digital" },
  },

  "digital-marketing-agency-in-electronic-city": {
    slug: "digital-marketing-agency-in-electronic-city",
    primaryKeyword: "digital marketing agency in Electronic City",
    metaTitle: "Digital Marketing Agency in Electronic City, Bangalore | Bizsun Creative",
    metaDescription:
      "Digital marketing agency in Electronic City, Bangalore. Local SEO, Google Ads, Instagram marketing & website design for businesses in Electronic City Phase 1 & 2.",
    keywords: [
      "digital marketing agency in Electronic City",
      "digital marketing company in Electronic City",
      "SEO company in Electronic City",
      "social media marketing Electronic City",
      "digital marketing near Electronic City",
      "Google Ads agency Electronic City",
      "digital marketing services Hosur Road",
    ],
    serviceType: "Digital Marketing & Local SEO",
    eyebrow: "Electronic City · Local SEO · Ads",
    h1: "Digital Marketing Agency in Electronic City",
    intro:
      "Grow your business in Electronic City with local SEO, Google Maps ranking, Google Ads and social media marketing from Bizsun Creative — a Bangalore digital agency on Hosur Road.",
    about: {
      heading: "Get found by customers in and around Electronic City",
      paragraphs: [
        "Thousands of people search every day for services 'near me' in Electronic City — clinics, schools, PGs, restaurants, salons, real estate and B2B suppliers. If your business is not on the first page of Google or in the Google Maps 3-pack, those customers are going to your competitors.",
        "We optimise your Google Business Profile, build local landing pages, fix your website's SEO and run hyper-local ad campaigns targeting Electronic City, Hosa Road, Bommasandra and nearby areas, so that the right customers find you and call you.",
      ],
    },
    services: [
      { title: "Local SEO & Google Maps", description: "Google Business Profile optimisation and map-pack ranking.", href: "/digital" },
      { title: "Google Ads", description: "Location-targeted search ads for Electronic City customers.", href: "/digital" },
      { title: "Instagram & Facebook Marketing", description: "Reels, posts and lead-gen campaigns for local audiences.", href: "/digital" },
      { title: "Website Design", description: "Mobile-friendly, fast websites that convert visitors into calls.", href: "/app-web-development" },
      { title: "Reputation Management", description: "Grow genuine Google reviews and manage your online image.", href: "/digital" },
      { title: "Branding & Creatives", description: "Logos, brochures and social media design.", href: "/branding" },
    ],
    reasons: [
      { title: "Hyper-local targeting", description: "Campaigns focused on the pin codes your customers live in." },
      { title: "Close by", description: "Our office near Electronic City means easy, in-person meetings." },
      { title: "Small-business friendly", description: "Starter plans for shops, clinics and local services." },
      { title: "Clear monthly reporting", description: "Calls, leads, rankings and spend in one report." },
    ],
    areas: [
      "Electronic City Phase 1",
      "Electronic City Phase 2",
      "Hosa Road",
      "Bommasandra",
      "Hebbagodi",
      "Chandapura",
      "Neeladri Nagar",
      "Kudlu Gate",
      "Singasandra",
      "Bommanahalli",
      "Begur",
      "Hulimavu",
    ],
    faqs: [
      {
        question: "Can you help my business rank on Google Maps in Electronic City?",
        answer:
          "Yes. We optimise your Google Business Profile, categories, photos, posts, local citations and reviews, and build location pages on your website to improve map-pack visibility.",
      },
      {
        question: "Do you offer digital marketing packages for small businesses in Electronic City?",
        answer:
          "Yes, we have affordable starter plans covering Google Business Profile, social media posting and basic ads, which can scale as your results grow.",
      },
      {
        question: "Which businesses benefit most from local digital marketing?",
        answer:
          "Clinics, dental and diagnostic centres, schools and coaching, real estate, PGs and hostels, restaurants and cafes, salons, gyms, retail stores and industrial suppliers.",
      },
      locationFaq,
      contactFaq,
    ],
    ctaHeading: "Ready to be the first business people find in Electronic City?",
    primaryCta: { label: "Get a Free Local SEO Audit", href: "/get-started" },
    secondaryCta: { label: "Contact Us", href: "/contact" },
  },

  "creative-agency-in-electronic-city": {
    slug: "creative-agency-in-electronic-city",
    primaryKeyword: "creative agency in Electronic City",
    metaTitle: "Creative Agency in Electronic City, Bangalore | Branding & Design | Bizsun Creative",
    metaDescription:
      "Creative agency in Electronic City, Bangalore. Logo design, brand identity, social media creatives, video, UI/UX and website design by Bizsun Creative.",
    keywords: [
      "creative agency in Electronic City",
      "creative agency in Bangalore",
      "branding agency in Electronic City",
      "graphic design company Electronic City",
      "logo design Electronic City Bangalore",
      "advertising agency Electronic City",
      "creative design agency Bengaluru",
      "video production agency Electronic City",
    ],
    serviceType: "Creative, Branding & Design Services",
    eyebrow: "Branding · Design · Video · Electronic City",
    h1: "Creative Agency in Electronic City, Bangalore",
    intro:
      "Bizsun Creative is a creative agency near Electronic City that crafts brand identities, logos, social media creatives, videos and websites that make Bangalore businesses look premium and memorable.",
    about: {
      heading: "Creative work that looks great and sells",
      paragraphs: [
        "Your brand is the first thing customers judge. A weak logo, inconsistent social media or an outdated website quietly costs you trust and sales. Our designers, video editors and strategists work together to create a consistent brand that stands out in a crowded Bangalore market.",
        "Because we are also a digital marketing and IT company, our creative work is built for performance — ad creatives designed to convert, websites designed to generate leads and brand guidelines that keep every touchpoint consistent.",
      ],
    },
    services: [
      { title: "Logo & Brand Identity", description: "Logos, colour palettes, typography and brand guidelines.", href: "/branding" },
      { title: "Social Media Creatives", description: "Posts, carousels, reels and ad creatives.", href: "/branding" },
      { title: "Video Production & Editing", description: "Brand films, product videos, reels and motion graphics.", href: "/branding" },
      { title: "Website & UI/UX Design", description: "Modern, conversion-focused website and app interfaces.", href: "/app-web-development" },
      { title: "Print & Packaging", description: "Brochures, flyers, standees, packaging and stationery.", href: "/branding" },
      { title: "Campaign Concepts", description: "Creative ideas for launches, festivals and ad campaigns.", href: "/digital" },
    ],
    reasons: [
      { title: "Strategy-led design", description: "Every design decision starts from your audience and goals." },
      { title: "In-house team", description: "Designers, editors and developers under one roof." },
      { title: "Fast turnaround", description: "Quick revisions and reliable timelines." },
      { title: "Design + marketing", description: "Creatives that are ready to run as ads and posts." },
    ],
    process: [
      { title: "Brief & research", description: "We study your brand, audience and competitors." },
      { title: "Concepts", description: "Multiple creative directions to choose from." },
      { title: "Refine", description: "Revisions until it feels exactly right." },
      { title: "Deliver", description: "All source files, formats and brand guidelines." },
    ],
    areas: commonAreas,
    faqs: [
      {
        question: "What does a creative agency in Electronic City do?",
        answer:
          "A creative agency designs how your brand looks and communicates — logo and identity, social media design, ads, videos, websites, brochures and packaging. We also make sure these assets work for marketing and lead generation.",
      },
      {
        question: "How long does a logo and brand identity project take?",
        answer:
          "A typical logo and brand identity project takes 2–4 weeks including research, concepts, revisions and final brand guidelines.",
      },
      {
        question: "Do you create social media content every month?",
        answer:
          "Yes. We offer monthly creative retainers with a content calendar, post and reel designs, captions and optional ad management.",
      },
      locationFaq,
      contactFaq,
    ],
    ctaHeading: "Let's build a brand people remember",
    primaryCta: { label: "Start Your Brand Project", href: "/get-started" },
    secondaryCta: { label: "See Branding Services", href: "/branding" },
  },

  "web-development-company-in-bangalore": {
    slug: "web-development-company-in-bangalore",
    primaryKeyword: "web development company in Bangalore",
    metaTitle: "Web Development Company in Bangalore | Website Design | Bizsun Creative",
    metaDescription:
      "Web development company in Bangalore building fast, SEO-friendly websites, e-commerce stores and web apps with Next.js, React & WordPress. Get a free website quote.",
    keywords: [
      "web development company in Bangalore",
      "website design company in Bangalore",
      "best web development company in Bangalore",
      "website developers in Bengaluru",
      "ecommerce website development Bangalore",
      "web design company Electronic City",
      "Next.js development company Bangalore",
      "WordPress developer Bangalore",
    ],
    serviceType: "Website Design & Web Development",
    eyebrow: "Websites · E-commerce · Web Apps · Bengaluru",
    h1: "Web Development Company in Bangalore",
    intro:
      "We design and develop fast, secure and SEO-friendly websites and web applications for Bangalore businesses — built to rank on Google and convert visitors into customers.",
    about: {
      heading: "Websites that load fast, rank well and generate leads",
      paragraphs: [
        "A modern website is your best salesperson. We build every site mobile-first with strong Core Web Vitals, clean technical SEO, schema markup and clear calls-to-action, so it performs from day one.",
        "From simple business websites to complex e-commerce stores, customer portals and SaaS dashboards, our Bangalore team covers UI/UX design, frontend, backend, integrations, hosting and ongoing support.",
      ],
    },
    services: [
      { title: "Business Websites", description: "Corporate and service websites that build trust.", href: "/app-web-development" },
      { title: "E-commerce Development", description: "Shopify, WooCommerce and custom online stores.", href: "/industry-focused" },
      { title: "Web Applications", description: "Portals, dashboards and SaaS products.", href: "/software" },
      { title: "UI/UX Design", description: "User research, wireframes and polished interfaces.", href: "/branding" },
      { title: "Website Redesign", description: "Modernise an old site without losing SEO rankings.", href: "/app-web-development" },
      { title: "Maintenance & Hosting", description: "Updates, backups, security and speed optimisation.", href: "/app-web-development" },
    ],
    reasons: [
      { title: "SEO built in", description: "Technical SEO, schema and speed optimisation from the start." },
      { title: "Modern tech stack", description: "Next.js, React, Node.js, WordPress and Shopify." },
      { title: "Conversion focused", description: "Layouts and CTAs designed to generate enquiries." },
      { title: "You own everything", description: "Full code, domain and content ownership." },
    ],
    areas: commonAreas,
    faqs: [
      {
        question: "How much does a website cost in Bangalore?",
        answer:
          "Cost depends on pages, features and integrations. Simple business websites cost far less than e-commerce stores or custom web apps. We share a fixed quote after understanding your requirements.",
      },
      {
        question: "How long does it take to build a website?",
        answer: "A business website usually takes 2–4 weeks. E-commerce and custom web applications typically take 6–12 weeks depending on scope.",
      },
      {
        question: "Will my website be SEO-friendly and mobile-friendly?",
        answer:
          "Yes. Every website we build is responsive, fast-loading and includes on-page SEO basics such as meta tags, sitemaps, schema markup and clean URLs.",
      },
      contactFaq,
    ],
    ctaHeading: "Need a website that brings business?",
    primaryCta: { label: "Get a Free Website Quote", href: "/get-started" },
    secondaryCta: { label: "View Web Services", href: "/app-web-development" },
  },

  "seo-company-in-bangalore": {
    slug: "seo-company-in-bangalore",
    primaryKeyword: "SEO company in Bangalore",
    metaTitle: "SEO Company in Bangalore | Local SEO & Google Ranking | Bizsun Creative",
    metaDescription:
      "SEO company in Bangalore helping businesses rank on Google. Local SEO, Google Maps ranking, technical SEO, content & link building. Get a free SEO audit today.",
    keywords: [
      "SEO company in Bangalore",
      "best SEO company in Bangalore",
      "SEO services in Bangalore",
      "local SEO Bangalore",
      "SEO agency Bengaluru",
      "SEO company in Electronic City",
      "Google ranking services Bangalore",
      "SEO expert in Bangalore",
    ],
    serviceType: "Search Engine Optimisation (SEO)",
    eyebrow: "Local SEO · Technical SEO · Content",
    h1: "SEO Company in Bangalore That Gets You Ranked",
    intro:
      "Bizsun Creative is an SEO company in Bangalore that helps businesses climb to the first page of Google, show up in Google Maps and get consistent organic leads without paying for every click.",
    about: {
      heading: "Sustainable SEO — no shortcuts, real rankings",
      paragraphs: [
        "We follow Google's guidelines and focus on what actually moves rankings: a technically healthy website, content that answers real customer questions, a strong Google Business Profile and quality backlinks from relevant sources.",
        "Every SEO campaign starts with keyword research specific to your area and industry in Bangalore, followed by a clear roadmap, monthly work log and ranking & traffic reports, so you can see the progress.",
      ],
    },
    services: [
      { title: "Local SEO & Google Business Profile", description: "Rank in the map pack for 'near me' searches.", href: "/digital" },
      { title: "On-page SEO", description: "Titles, content, internal links and schema markup.", href: "/digital" },
      { title: "Technical SEO", description: "Speed, Core Web Vitals, indexing and crawl fixes.", href: "/app-web-development" },
      { title: "Content & Blogging", description: "Keyword-focused articles and service pages.", href: "/digital" },
      { title: "Link Building", description: "Quality citations, PR and industry backlinks.", href: "/digital" },
      { title: "SEO Reporting", description: "Rankings, traffic and leads in monthly reports.", href: "/analytics" },
    ],
    reasons: [
      { title: "White-hat only", description: "Safe, guideline-compliant SEO that lasts." },
      { title: "Local expertise", description: "Bangalore area-wise keyword and competitor research." },
      { title: "Developers in-house", description: "Technical fixes implemented, not just recommended." },
      { title: "Transparent progress", description: "Monthly work logs and ranking reports." },
    ],
    areas: commonAreas,
    faqs: [
      {
        question: "Can you guarantee a #1 ranking on Google?",
        answer:
          "No honest SEO company can guarantee a #1 position because Google controls rankings. What we guarantee is a proven process, transparent work and steady improvement in rankings, traffic and leads.",
      },
      {
        question: "How long does SEO take in Bangalore?",
        answer: "Most businesses see noticeable improvement in 3–6 months, depending on competition, website condition and content.",
      },
      {
        question: "Do you offer SEO for small businesses?",
        answer: "Yes. Local SEO packages are ideal for clinics, shops, restaurants, schools and service providers in Bangalore.",
      },
      contactFaq,
    ],
    ctaHeading: "Find out why you are not ranking — for free",
    primaryCta: { label: "Get a Free SEO Audit", href: "/get-started" },
    secondaryCta: { label: "Talk to an SEO Expert", href: "/contact" },
  },

  "software-company-in-bangalore": {
    slug: "software-company-in-bangalore",
    primaryKeyword: "software company in Bangalore",
    metaTitle: "Software Development Company in Bangalore | Custom Software | Bizsun Creative",
    metaDescription:
      "Software development company in Bangalore building custom software, ERP, CRM, SaaS and mobile apps for startups & SMEs. Near Electronic City. Get a free consultation.",
    keywords: [
      "software company in Bangalore",
      "software development company in Bangalore",
      "custom software development Bangalore",
      "top software companies in Bangalore",
      "software company in Electronic City",
      "ERP software development Bangalore",
      "SaaS development company Bangalore",
      "mobile app development company Bangalore",
    ],
    serviceType: "Custom Software & App Development",
    eyebrow: "Custom Software · SaaS · Mobile Apps",
    h1: "Software Development Company in Bangalore",
    intro:
      "Bizsun Creative builds custom software, SaaS products, ERP/CRM systems and mobile apps for startups and growing businesses in Bangalore — designed around your exact workflows.",
    about: {
      heading: "Custom software that fits your business",
      paragraphs: [
        "Off-the-shelf tools rarely fit perfectly. We build software that matches how your team actually works — automating repetitive tasks, connecting your systems and giving you real-time visibility into your business.",
        "Our engineers work with modern, scalable technologies, follow agile delivery with regular demos and provide documentation, training and long-term support, so your software keeps improving after launch.",
      ],
    },
    services: [
      { title: "Custom Business Software", description: "Workflow, inventory, billing and HR systems.", href: "/software" },
      { title: "ERP & CRM Development", description: "Centralise sales, operations and customer data.", href: "/automation" },
      { title: "SaaS Product Development", description: "MVPs and scalable multi-tenant platforms.", href: "/software" },
      { title: "Mobile App Development", description: "Android, iOS, Flutter and React Native.", href: "/app-web-development" },
      { title: "API & Integrations", description: "Payment gateways, WhatsApp, ERPs and third-party APIs.", href: "/software" },
      { title: "Maintenance & Support", description: "Bug fixes, upgrades and performance monitoring.", href: "/software" },
    ],
    reasons: [
      { title: "Agile delivery", description: "Weekly demos so you see progress continuously." },
      { title: "Scalable architecture", description: "Built to handle growth in users and data." },
      { title: "Secure by design", description: "Best practices for data security and access control." },
      { title: "Full ownership", description: "You own the source code and IP." },
    ],
    process: [
      { title: "Requirements", description: "Workshops to map processes and features." },
      { title: "Design", description: "Architecture, wireframes and prototypes." },
      { title: "Develop & test", description: "Sprints with QA and user feedback." },
      { title: "Deploy & support", description: "Launch, training and maintenance." },
    ],
    areas: commonAreas,
    faqs: [
      {
        question: "What type of software do you develop?",
        answer: "Custom business software, ERP and CRM systems, SaaS platforms, customer portals, mobile apps and integrations with third-party services.",
      },
      {
        question: "Do you build MVPs for startups in Bangalore?",
        answer: "Yes. We help startups validate ideas quickly with a focused MVP, then scale the product as they grow.",
      },
      {
        question: "Will I own the source code?",
        answer: "Yes. On project completion, you receive full ownership of the source code, documentation and intellectual property.",
      },
      contactFaq,
    ],
    ctaHeading: "Have a software idea? Let's build it.",
    primaryCta: { label: "Discuss Your Project", href: "/get-started" },
    secondaryCta: { label: "View Software Services", href: "/software" },
  },
};

/** Internal-link list for footer and related-pages sections. */
export const localSeoLinks = [
  { href: "/it-company-in-bangalore", label: "IT Company in Bangalore" },
  { href: "/it-company-in-electronic-city", label: "IT Company in Electronic City" },
  { href: "/digital-marketing-company-in-bangalore", label: "Digital Marketing Company" },
  { href: "/digital-marketing-agency-in-electronic-city", label: "Digital Marketing Electronic City" },
  { href: "/creative-agency-in-electronic-city", label: "Creative Agency Electronic City" },
  { href: "/web-development-company-in-bangalore", label: "Web Development Bangalore" },
  { href: "/seo-company-in-bangalore", label: "SEO Company in Bangalore" },
  { href: "/software-company-in-bangalore", label: "Software Company Bangalore" },
];
