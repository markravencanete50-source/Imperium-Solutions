import type { Post } from "./posts";

// Offshore and Philippines posts (2026-11-30). Same rules as posts.ts: no em dashes, emojis, or decorative
// symbols, real photos only, and every claim about Imperium matches the site and the public Upwork profile.

const UPWORK = "https://www.upwork.com/agencies/1296021528865828864/";

export const hireOffshoreTeamPost: Post = {
  slug: "how-to-hire-offshore-team-philippines",
  title: "How to Hire an Offshore Team in the Philippines: A 7 Step Guide",
  description:
    "To hire an offshore team in the Philippines, define the work, pick a model, check the agency's record, and plan a 90 day launch. Here are all seven steps.",
  excerpt:
    "A practical guide for US, UK, Australian, and New Zealand businesses: what to decide before you hire, how to check an offshore agency, and what the first 90 days should look like.",
  published: "2026-11-30",
  updated: "2026-12-06",
  section: "Offshore staffing",
  keywords: [
    "hire offshore team Philippines",
    "hire offshore staff Philippines Australia",
    "hire offshore staff Philippines New Zealand",
    "offshore staffing Philippines",
    "offshore agency",
    "outsourcing to the Philippines",
    "managed offshore team",
  ],
  image: {
    src: "/images/back.webp",
    alt: "Hands typing on a laptop at a desk by a window",
    width: 1100,
    height: 700,
  },
  body: [
    {
      type: "p",
      text: [
        { b: "To hire an offshore team in the Philippines, decide which work to hand over, choose between freelancers and a managed agency, check the agency's public record, agree coverage hours and standards, and launch over 90 days." },
        " This guide walks through each step, with the questions to ask before you sign anything.",
      ],
    },
    {
      type: "p",
      text: [
        "The Philippines is one of the largest outsourcing destinations in the world. English is an official language, and many people there have years of experience in customer support and back office roles for US and UK companies. That makes it a common first choice for growing businesses that want more capacity without building a local department.",
      ],
    },

    { type: "h2", id: "step-1-define-the-work", text: "1. Define the work you want to hand over" },
    {
      type: "p",
      text: [
        "Start with the work, not the job title. List the recurring tasks that take up your team's time and could follow a clear process. Good first candidates are:",
      ],
    },
    {
      type: "ul",
      items: [
        ["Customer support by live chat, email, or phone, including ticket follow ups"],
        ["Inbox and calendar management, appointment setting, and data entry"],
        ["CRM updates, lead follow ups, and sales administration"],
        ["Project tracking, process documentation, and weekly reporting"],
      ],
    },
    {
      type: "p",
      text: [
        "Keep work that depends on deep product decisions or sensitive negotiations in house at first. You can expand the scope once the team is stable.",
      ],
    },

    { type: "h2", id: "step-2-choose-a-model", text: "2. Choose a freelancer, a staffing firm, or a managed team" },
    {
      type: "defs",
      items: [
        { lead: "Freelancer.", text: "One person you find, train, schedule, and check yourself. Low cost to start, but you carry all of the management, and the work stops when they are away." },
        { lead: "Staffing firm.", text: "Finds candidates for you, then hands over the daily management. You still supervise, coach, and measure the work." },
        { lead: "Managed offshore team.", text: "The agency recruits, trains, schedules, supervises, quality checks, and reports on the team. You set the standards and manage outcomes, not people." },
      ],
    },
    {
      type: "p",
      text: [
        "If you do not have a manager with time to run a remote team every day, a managed team is usually the safer choice. ",
        { text: "Here is how a managed offshore team works", href: "/offshore-staffing-philippines" },
        ".",
      ],
    },

    { type: "h2", id: "step-3-check-the-record", text: "3. Check the agency's record before you call" },
    {
      type: "p",
      text: [
        "Any agency can say it is the best. Look for a record you can verify yourself:",
      ],
    },
    {
      type: "ul",
      items: [
        ["Ratings and job success on a public marketplace such as Upwork, where clients rate each contract"],
        ["Hours delivered and how long the agency has been active"],
        ["Written client reviews you can read in full"],
        ["Work in your channel or industry, for example live chat for a fintech company or admin for a real estate firm"],
      ],
    },
    {
      type: "p",
      text: [
        "Be careful with claims that cannot be checked, and with reviews that only appear on the agency's own website.",
      ],
    },

    { type: "h2", id: "step-4-coverage-hours", text: "4. Agree coverage hours and time zones" },
    {
      type: "p",
      text: [
        "Philippine Time is UTC+8 and does not change for daylight saving. That means a team in the Philippines can work the evening and night shift locally to cover a US or UK business day, or cover your evenings and weekends.",
      ],
    },
    {
      type: "p",
      text: [
        "Decide whether you need business hours, extended hours, or round the clock cover, and for which time zone. Write the exact windows into the service standards. ",
        { text: "See how coverage hours work", href: "/services#coverage" },
        ".",
      ],
    },

    { type: "h2", id: "step-5-standards", text: "5. Set the service standards and KPIs" },
    {
      type: "p",
      text: ["Before launch, agree in writing on:"],
    },
    {
      type: "ul",
      items: [
        ["Response and resolution times for each channel"],
        ["Quality checks: how many interactions are reviewed and what a good one looks like"],
        ["Escalation rules: what the team resolves and what comes to you"],
        ["Reporting: what you receive every week and every month"],
      ],
    },

    { type: "h2", id: "step-6-access", text: "6. Prepare access, tools, and documentation" },
    {
      type: "p",
      text: [
        "The team will need access to your help desk, CRM, inbox, or project tools, ideally with their own accounts and only the permissions they need. Share any product guides, saved replies, and process notes you have. If your processes are not written down yet, a good agency will help you document them during the launch.",
      ],
    },
    {
      type: "p",
      text: [
        "If you handle regulated data, such as health or payment information, scope those requirements with the agency before launch rather than after.",
      ],
    },

    { type: "h2", id: "step-7-first-90-days", text: "7. Plan the first 90 days" },
    {
      type: "defs",
      ordered: true,
      items: [
        { lead: "Days 1 to 30: Launch.", text: "Confirm requirements, coordinate staffing, train the team, go live, and set KPIs." },
        { lead: "Days 31 to 60: Stabilize.", text: "Monitor quality, coach the team, and fix gaps in workflows and documentation." },
        { lead: "Days 61 to 90: Review.", text: "Review performance together and decide what to adjust or expand." },
      ],
    },
    {
      type: "p",
      text: [
        "This is the plan every Imperium engagement follows. ",
        { text: "See the full 90 day plan", href: "/how-it-works" },
        ". Actual timelines depend on scope and staffing needs.",
      ],
    },

    { type: "h2", id: "australia-new-zealand", text: "Hiring offshore staff from the Philippines for an Australian or New Zealand business" },
    {
      type: "p",
      text: [
        "The steps above apply in Australia and New Zealand too, and the time zones work in your favour. The Philippines is 2 to 3 hours behind Sydney and Melbourne and 4 to 5 hours behind Auckland, depending on daylight saving, so a team can work your normal business day without overnight shifts.",
      ],
    },
    {
      type: "ul",
      items: [
        ["Set the shift in your local time and let the agency handle the scheduling, including daylight saving changes"],
        ["Agree the communication tools and response times you expect, the same as for an in-house hire"],
        ["Confirm how customer and employee data is handled, so the arrangement meets your obligations under the Australian Privacy Act 1988 or the New Zealand Privacy Act 2020"],
        ["Ask whether the agency already supports clients in your region and how it handles public holidays in both countries"],
      ],
    },
    {
      type: "p",
      text: [
        "A managed ",
        { text: "offshore staffing agency in the Philippines", href: "/offshore-staffing-philippines" },
        " recruits, trains, and supervises the team, so you do not need to set up a local entity or manage payroll in the Philippines.",
      ],
    },

    { type: "h2", id: "mistakes-to-avoid", text: "Common mistakes when hiring offshore" },
    {
      type: "ul",
      items: [
        ["Hiring on hourly rate alone, then spending your own hours managing the team"],
        ["Handing over work with no written process or success measures"],
        ["Skipping the stabilize phase and judging the team in its first two weeks"],
        ["Choosing an agency whose track record you cannot check"],
      ],
    },

    { type: "h2", id: "how-imperium-helps", text: "How Imperium Solutions helps" },
    {
      type: "p",
      text: [
        "Imperium Solutions is an offshore staffing agency in the Philippines. We run managed ",
        { text: "customer support", href: "/services/outsourced-customer-support" },
        ", ",
        { text: "virtual assistant", href: "/services/virtual-assistant-services" },
        ", and ",
        { text: "back office and operations", href: "/services/back-office-operations" },
        " teams for US, UK, and international businesses. You define the work and the standards. We recruit, train, schedule, supervise, and report on the team.",
      ],
    },
    {
      type: "p",
      text: [
        "Imperium is one of the Top Rated agencies in the Philippines on Upwork, with 100% Job Success across 27 jobs and more than 4,900 hours delivered since 2020. ",
        { text: "See the results", href: "/results" },
        " or check every figure on our ",
        { text: "public Upwork agency profile", href: UPWORK },
        ".",
      ],
    },
    {
      type: "cta",
      title: "Planning your first offshore team?",
      text: "Book a 15 minute consultation. Tell us what work you want to hand over and the hours you need covered, and we will tell you how we would set it up.",
    },
  ],
  faq: [
    {
      q: "How do I hire offshore staff from the Philippines for an Australian or New Zealand business?",
      a: "Follow the same steps: define the work, choose a model, check the agency's public record, and plan a 90 day launch. The Philippines is only 2 to 5 hours behind Australia and New Zealand, so the team can work your business day. Confirm data handling meets the Australian or New Zealand Privacy Act.",
    },
    {
      q: "How do I hire an offshore team in the Philippines?",
      a: "Define the work to hand over, choose between a freelancer, a staffing firm, or a managed team, check the agency's public record, agree coverage hours and service standards, prepare access and documentation, and plan a 90 day launch.",
    },
    {
      q: "Is it better to hire a freelancer or an offshore agency?",
      a: "A freelancer costs less to start but you manage everything yourself. A managed offshore agency handles recruitment, training, scheduling, supervision, quality checks, and reporting, which suits businesses without a manager free to run a remote team every day.",
    },
    {
      q: "What time zone does an offshore team in the Philippines work?",
      a: "Philippine Time is UTC+8 with no daylight saving. Offshore teams work the shift that matches your business, so they can cover US or UK business hours, evenings, weekends, or round the clock.",
    },
    {
      q: "How long does it take to launch an offshore team?",
      a: "A structured launch runs about 90 days: launch in days 1 to 30, stabilize in days 31 to 60, and review in days 61 to 90. The team usually goes live inside the first 30 days, depending on scope and staffing.",
    },
  ],
  related: [
    { href: "/blog/customer-service-outsourcing-philippines", title: "Customer service outsourcing in the Philippines", text: "Costs, benefits, and how to choose a provider." },
    { href: "/offshore-staffing-philippines", title: "Offshore staffing in the Philippines", text: "How a managed offshore team works and the record behind it." },
    { href: "/how-it-works", title: "How it works", text: "The first 90 days, step by step." },
  ],
};

export const offshoreVsNearshorePost: Post = {
  slug: "offshore-vs-nearshore-vs-onshore-support",
  title: "Offshore vs Nearshore vs Onshore Support: Which Should You Choose?",
  description:
    "Offshore support costs least and covers more hours, nearshore shares your time zone, and onshore is closest to your customers. Here is how to choose.",
  excerpt:
    "Three ways to add a support or back office team, compared on cost, time zones, communication, and control, with a simple way to decide.",
  published: "2026-11-30",
  updated: "2026-11-30",
  section: "Offshore staffing",
  keywords: [
    "offshore vs nearshore",
    "offshore vs onshore",
    "offshore customer support",
    "nearshore outsourcing",
    "offshore agency",
  ],
  image: {
    src: "/images/model.webp",
    alt: "Headphones and a laptop on a desk",
    width: 1600,
    height: 900,
  },
  body: [
    {
      type: "p",
      text: [
        { b: "Offshore support uses a team in a distant country, usually at the lowest cost and with the easiest round the clock cover. Nearshore uses a nearby country in a similar time zone. Onshore uses a team in your own country." },
        " The right choice depends on your budget, the hours you need covered, and how closely the team must work with your own staff.",
      ],
    },

    { type: "h2", id: "definitions", text: "What do offshore, nearshore, and onshore mean?" },
    {
      type: "defs",
      items: [
        { lead: "Offshore.", text: "A team in a distant country, for example a team in the Philippines supporting a US or UK business." },
        { lead: "Nearshore.", text: "A team in a nearby country with a similar time zone, for example Latin America for US businesses or Eastern Europe for UK businesses." },
        { lead: "Onshore.", text: "A team in the same country as your business, either in house or through a local agency." },
      ],
    },

    { type: "h2", id: "comparison", text: "How they compare" },
    {
      type: "defs",
      items: [
        { lead: "Cost.", text: "Offshore is usually the lowest, nearshore sits in the middle, and onshore is the highest because you pay local wages and overheads." },
        { lead: "Time zones.", text: "Nearshore and onshore teams share most of your working day. Offshore teams work a shift matched to your hours, which also makes evening, overnight, and weekend cover easier to staff." },
        { lead: "Communication.", text: "Onshore teams share your language and culture. Nearshore and offshore teams vary by country, so check language skills and customer service experience." },
        { lead: "Control and oversight.", text: "This depends less on location and more on the model. A managed team with supervision, quality checks, and weekly reporting gives you more control than a loose group of freelancers anywhere." },
        { lead: "Scaling.", text: "Offshore destinations with a large support workforce, such as the Philippines, make it easier to add people quickly." },
      ],
    },

    { type: "h2", id: "when-offshore", text: "When offshore support is the best fit" },
    {
      type: "ul",
      items: [
        ["You need evening, overnight, weekend, or round the clock coverage"],
        ["Cost per person matters and you want to grow the team over time"],
        ["The work follows clear processes: support tickets, live chat, admin, CRM updates, or reporting"],
        ["You want the team managed for you rather than supervising it yourself"],
      ],
    },
    {
      type: "p",
      text: [
        "Many US and UK businesses choose the Philippines for offshore support because English is an official language and the country has a large, experienced customer service workforce. ",
        { text: "Read more about offshore staffing in the Philippines", href: "/offshore-staffing-philippines" },
        ".",
      ],
    },

    { type: "h2", id: "when-nearshore", text: "When nearshore makes more sense" },
    {
      type: "p",
      text: [
        "Nearshore suits teams that need constant live collaboration during your own business day, such as engineers or analysts in daily meetings with your staff, and that do not need much after hours cover.",
      ],
    },

    { type: "h2", id: "when-onshore", text: "When onshore is worth the cost" },
    {
      type: "p",
      text: [
        "Onshore is worth paying for when the work needs local knowledge, face to face contact, or must stay in the country for legal or contract reasons. Some businesses keep a small onshore team for complex cases and use an offshore team for routine volume.",
      ],
    },

    { type: "h2", id: "how-to-decide", text: "A simple way to decide" },
    {
      type: "defs",
      ordered: true,
      items: [
        { lead: "List the work.", text: "Which tasks follow a clear process, and which need local knowledge or constant live collaboration?" },
        { lead: "Map the hours.", text: "When do your customers need answers? If it is outside your working day, offshore coverage is easier to staff." },
        { lead: "Check the rules.", text: "Does any data or work have to stay in your country? Keep that part onshore." },
        { lead: "Choose the model.", text: "Decide whether you will manage the team yourself or want a managed team with supervision and reporting included." },
        { lead: "Verify the partner.", text: "Whatever the location, choose a partner with a record you can check." },
      ],
    },
    {
      type: "p",
      text: [
        "For a step by step plan, read ",
        { text: "how to hire an offshore team in the Philippines", href: "/blog/how-to-hire-offshore-team-philippines" },
        ".",
      ],
    },

    { type: "h2", id: "how-imperium-helps", text: "How Imperium Solutions helps" },
    {
      type: "p",
      text: [
        "Imperium Solutions runs managed offshore teams from the Philippines for ",
        { text: "customer support", href: "/services/outsourced-customer-support" },
        ", ",
        { text: "virtual assistance", href: "/services/virtual-assistant-services" },
        ", and ",
        { text: "back office operations", href: "/services/back-office-operations" },
        ". The team works your hours, and we handle recruitment, training, scheduling, supervision, quality assurance, and reporting.",
      ],
    },
    {
      type: "p",
      text: [
        "We are one of the Top Rated agencies in the Philippines on Upwork, with 100% Job Success across 27 jobs and more than 4,900 hours delivered. ",
        { text: "Read client reviews", href: "/testimonials" },
        " or check the figures on our ",
        { text: "public Upwork agency profile", href: UPWORK },
        ".",
      ],
    },
    {
      type: "cta",
      title: "Not sure which model fits?",
      text: "Book a 15 minute consultation. Tell us the work and the hours you need covered, and we will tell you honestly whether an offshore team is the right fit.",
    },
  ],
  faq: [
    {
      q: "What is the difference between offshore and nearshore?",
      a: "Offshore uses a team in a distant country, often in a very different time zone, such as the Philippines for a US business. Nearshore uses a nearby country with a similar time zone, such as Latin America for a US business.",
    },
    {
      q: "Is offshore customer support cheaper than onshore?",
      a: "Usually, yes. Offshore teams typically cost less per person than onshore teams because of lower local wages and overheads. The total cost depends on the number of people, coverage hours, channels, and how complex the work is.",
    },
    {
      q: "Can an offshore team work US business hours?",
      a: "Yes. Offshore teams in the Philippines commonly work a shift matched to US or UK business hours, and can also cover evenings, weekends, or round the clock.",
    },
    {
      q: "Which is better for customer support: offshore or nearshore?",
      a: "Offshore is often the better fit for customer support that needs long coverage hours, steady volume, and a growing team. Nearshore fits work that needs live collaboration with your staff during your own business day.",
    },
  ],
  related: [
    { href: "/blog/customer-service-outsourcing-philippines", title: "Customer service outsourcing in the Philippines", text: "Costs, benefits, and how to choose a provider." },
    { href: "/services/outsourced-customer-support", title: "Outsourced customer support", text: "Live chat, email, and voice support on your hours." },
    { href: "/offshore-staffing-philippines", title: "Offshore staffing in the Philippines", text: "Why businesses choose a managed offshore team." },
  ],
};
