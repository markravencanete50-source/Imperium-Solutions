import type { Block, Inline, Post } from "./posts";

// Written by us (2026-12-06) to target "best VA agency in the Philippines", "trusted VA agency Philippines",
// "virtual assistant agency Philippines" and "top virtual assistant companies Philippines".
// Every competitor fact comes from that company's own website as read on 2026-12-06. Published prices are quoted
// only where the company publishes them. No ratings, no invented numbers. Competitor links are nofollow.
// Imperium is listed first with an editorial disclosure, the same pattern as bestCompaniesPost.ts.

const p = (...text: Inline[]): Block => ({ type: "p", text });
const h2 = (id: string, text: string): Block => ({ type: "h2", id, text });
const h3 = (text: string): Block => ({ type: "h3", text });
const site = (label: string, href: string): Block => p("Website: ", { text: label, href, nofollow: true });
const fit = (text: string): Block => p({ b: "Best suited for:" }, " ", text);
const model = (text: string): Block => p({ b: "Model:" }, " ", text);
const price = (text: string): Block => p({ b: "Published pricing:" }, " ", text);

export const vaAgenciesPost: Post = {
  slug: "best-va-agencies-philippines",
  title: "9 Best VA Agencies in the Philippines for 2027",
  description:
    "Compare 9 virtual assistant agencies in the Philippines: managed VA agencies, staff leasing firms, and hiring platforms, with pricing and how to choose one.",
  excerpt:
    "A disclosed shortlist of virtual assistant agencies and platforms in the Philippines: how each one works, who it suits, what it publishes about pricing, and how to choose a VA agency you can trust.",
  published: "2026-12-06",
  updated: "2026-12-06",
  section: "Virtual assistance",
  keywords: [
    "best VA agency in the Philippines",
    "virtual assistant agency Philippines",
    "trusted VA agency Philippines",
    "top virtual assistant companies Philippines",
    "outsourcing VA agency Philippines",
  ],
  image: {
    src: "/images/back.webp",
    alt: "Hands typing on a laptop at a desk by a window",
    width: 1100,
    height: 700,
  },
  body: [
    p("Hiring a virtual assistant from the Philippines is one of the most common ways growing businesses add capacity. The harder question is how to hire one."),
    p("You can work with a managed VA agency that recruits, trains, and supervises the assistant for you, lease staff through an offshore staffing firm, pay a one-time placement fee, or hire directly on a job platform. Each option suits a different kind of business."),
    p("This guide compares nine virtual assistant agencies and platforms in the Philippines and explains how to choose one you can trust."),

    h2("best-va-agencies", "What are the best VA agencies in the Philippines?"),
    p("Nine options worth evaluating are Imperium Solutions, MyOutDesk, Stealth Agents, Outsource Access, Remote Staff, Penbrothers, VirtualStaff.ph, Virtual Staff Finder, and OnlineJobs.ph. The best fit depends on whether you want a managed assistant, a leased employee you direct yourself, or a direct hire."),
    p(
      { b: "Editorial disclosure:" },
      " This guide is published by Imperium Solutions, which is included in the comparison. It is a shortlist, not an independently audited ranking."
    ),
    h3("How we chose these companies"),
    p("Every company on this list places Philippine-based virtual assistants or remote staff with overseas businesses and describes its services publicly on its own website. We included different models on purpose, from fully managed agencies to a hiring platform, because the right model matters more than the brand."),
    p("Everything we say about the other companies comes from their own websites as of December 2026. We quote pricing only where a company publishes it. Services and prices change, so confirm the details directly before you sign."),

    h2("at-a-glance", "VA agencies in the Philippines at a glance"),
    {
      type: "table",
      caption: "Nine virtual assistant agencies and platforms in the Philippines compared by model and fit",
      head: ["Company", "Model", "Potential best fit", "Pricing published"],
      rows: [
        ["Imperium Solutions", "Managed VA and support agency", "Owners who want a supervised VA, not a freelancer", "Custom quote"],
        ["MyOutDesk", "Managed placement of full-time staff", "US real estate businesses", "Not published"],
        ["Stealth Agents", "Managed VA staffing", "Owners across many industries", "Not published"],
        ["Outsource Access", "Managed BPO and VA firm", "Small businesses in service industries", "Not published"],
        ["Remote Staff", "Staff leasing, EOR, or recruitment", "Australian, UK, US, and Canadian businesses", "Not published"],
        ["Penbrothers", "Staff leasing and managed offshore teams", "Businesses hiring skilled or technical roles", "Yes"],
        ["VirtualStaff.ph", "Staff leasing per seat", "Small businesses that want to pick and pay staff", "Yes"],
        ["Virtual Staff Finder", "One-time placement", "Owners who will manage the VA themselves", "Not shown"],
        ["OnlineJobs.ph", "Job platform, direct hire", "Owners comfortable recruiting directly", "Yes"],
      ],
    },

    h2("imperium-solutions", "1. Imperium Solutions"),
    fit("Business owners, executives, and growing teams who want a virtual assistant who is recruited, trained, and supervised for them."),
    p(
      "Imperium Solutions is a ",
      { text: "virtual assistant agency in the Philippines", href: "/services/virtual-assistant-services" },
      ", based in Cagayan de Oro, that runs managed VA, customer support, and back office teams for US, UK, and international businesses."
    ),
    p("Clients set the tasks, hours, and standards. Imperium recruits, trains, schedules, supervises, and quality checks the assistant and reports on the work every week, so the client is not managing a freelancer."),
    h3("Core services"),
    {
      type: "ul",
      items: [
        [{ text: "Virtual assistants", href: "/services/virtual-assistant-services" }, " for inbox, calendar, CRM, and executive support"],
        ["Sales administration and lead follow ups"],
        [{ text: "Customer and technical support", href: "/services/outsourced-customer-support" }, " by live chat, email, and voice"],
        [{ text: "Back office and operations", href: "/services/back-office-operations" }],
      ],
    },
    model("Managed agency. One point of contact, a 90 day launch plan, and weekly reporting."),
    p(
      "Imperium is one of the Top Rated agencies in the Philippines on Upwork, with 100% Job Success across 27 jobs and more than 4,900 hours delivered. ",
      { text: "See the results", href: "/results" },
      " or check every figure on our ",
      { text: "public Upwork agency profile", href: "https://www.upwork.com/agencies/1296021528865828864/" },
      "."
    ),
    price("Custom quote based on hours, tasks, and team size."),
    p("Website: ", { text: "imperiumsolutionsinc.com", href: "/" }),

    h2("myoutdesk", "2. MyOutDesk"),
    fit("US businesses, especially in real estate, that want full-time remote staff."),
    p("MyOutDesk recruits and places full-time Philippine-based staff it calls Virtual Professionals, with roles such as executive assistants, marketing specialists, and accounting support. Its site emphasizes training on US real estate work and tools."),
    model("Managed placement of full-time remote staff, with a Manila office."),
    h3("What to consider"),
    p("Ask how ongoing supervision works after placement, what is included in the monthly fee, and how replacements are handled."),
    site("myoutdesk.com", "https://www.myoutdesk.com/"),

    h2("stealth-agents", "3. Stealth Agents"),
    fit("Business owners in many industries who want part-time or full-time assistants on US hours."),
    p("Stealth Agents provides executive and administrative assistants, lead generation and appointment setting, customer support including round the clock coverage, ecommerce and social media help, data entry, and bookkeeping support."),
    model("Managed VA staffing with a dedicated campaign manager, part-time or full-time, and no long-term contract according to its site."),
    h3("What to consider"),
    p("Pricing is quoted after a call, so ask for the full monthly cost in writing and confirm where your assistant will be based."),
    site("stealthagents.com", "https://www.stealthagents.com/"),

    h2("outsource-access", "4. Outsource Access"),
    fit("Small businesses in service industries such as accounting, real estate, ecommerce, healthcare, and legal."),
    p("Outsource Access describes fully managed, trained staff from the Philippines for customer service, general admin, accounting and finance, ecommerce operations, digital marketing, and IT support."),
    model("Managed BPO and VA firm."),
    h3("What to consider"),
    p("Ask how the managed model works day to day, who your point of contact is, and how quality is measured."),
    site("outsourceaccess.com", "https://outsourceaccess.com/"),

    h2("remote-staff", "5. Remote Staff"),
    fit("Businesses in Australia, the UK, the US, and Canada that want Filipino staff and flexible hiring options."),
    p("Remote Staff offers vetted remote talent, employer of record services, recruitment-only hiring, and a bring-your-own-staff option, with onboarding support and a replacement bench. It lists offices in Australia, the US, and Makati City."),
    model("Staff leasing and employer of record, a managed team, or recruitment-only, chosen by the client."),
    h3("What to consider"),
    p("Decide how much day to day management you want to keep, since the right Remote Staff option depends on it."),
    site("remotestaff.com.au", "https://remotestaff.com.au/"),

    h2("penbrothers", "6. Penbrothers"),
    fit("Businesses building offshore teams that include skilled and technical roles."),
    p("Penbrothers handles talent sourcing and recruitment, HR and payroll administration, and onboarding for offshore staff in the Philippines, from data entry specialists to developers and managers."),
    model("Staff leasing with a fixed monthly management fee per employee plus the employee's compensation."),
    price("A $500 monthly management fee per employee on top of salary and benefits, according to its website."),
    site("penbrothers.com", "https://penbrothers.com/"),

    h2("virtualstaff-ph", "7. VirtualStaff.ph"),
    fit("Small businesses that want to choose their own staff member and set the salary."),
    p("VirtualStaff.ph lets businesses add pre-vetted Philippine-based staff, part-time or full-time, and handles payroll support, attendance tracking, and replacement help through a monthly seat."),
    model("Staff leasing. You choose the person and the salary, and VirtualStaff.ph pays them."),
    price("A $99 monthly fee per staff member plus the staff salary, according to its website."),
    site("virtualstaff.ph", "https://virtualstaff.ph/"),

    h2("virtual-staff-finder", "8. Virtual Staff Finder"),
    fit("Owners who want help finding a Filipino assistant and are ready to manage them directly."),
    p("Virtual Staff Finder matches businesses with Filipino virtual assistants for tasks such as calendar and email management, travel booking, data entry, and support tickets, for a one-time fee with no ongoing margin."),
    model("One-time placement. After the match, you manage the assistant yourself."),
    site("virtualstafffinder.com", "https://www.virtualstafffinder.com/"),

    h2("onlinejobs-ph", "9. OnlineJobs.ph"),
    fit("Owners who are comfortable recruiting, training, and managing a VA themselves."),
    p("OnlineJobs.ph is a job platform rather than an agency. Employers post jobs, search worker profiles, interview, and hire Filipino workers directly, full-time, part-time, or per project."),
    model("Job platform and direct hire. The employer handles screening, training, and supervision."),
    price("Free, PRO, and Premium plans, with paid plans from $69 a month, according to its pricing page."),
    site("onlinejobs.ph", "https://www.onlinejobs.ph/"),

    h2("agency-models", "Managed VA agency, staff leasing, or job platform?"),
    p("Most of the difference between VA agencies in the Philippines comes down to who manages the assistant after day one."),
    {
      type: "table",
      caption: "How the main ways to hire a virtual assistant in the Philippines compare",
      head: ["Model", "Who recruits", "Who manages day to day", "Best when"],
      rows: [
        ["Managed VA agency", "Agency", "Agency, to your standards", "You want results without supervising"],
        ["Staff leasing or EOR", "Agency or you", "You", "You want a dedicated employee and have time to manage"],
        ["One-time placement", "Agency", "You", "You want help finding someone, then full control"],
        ["Job platform", "You", "You", "You have hiring experience and want the lowest fees"],
      ],
    },
    p(
      "If you are unsure which model fits, read ",
      { text: "how to hire an offshore team in the Philippines", href: "/blog/how-to-hire-offshore-team-philippines" },
      "."
    ),

    h2("trusted-va-agency", "How to choose a trusted VA agency in the Philippines"),
    p("Anyone can call themselves the best VA agency in the Philippines. Trust comes from what you can check."),
    {
      type: "defs",
      ordered: true,
      items: [
        { lead: "A record you can verify.", text: "Public client reviews, a job success score, or case studies you can confirm, not only testimonials on the agency's own site." },
        { lead: "A real business.", text: "A registered company, a business address, and named contacts." },
        { lead: "Clear recruitment and training.", text: "How candidates are tested for writing, comprehension, and the tools you use, and how they learn your processes." },
        { lead: "Supervision and quality checks.", text: "Who reviews the work, how often, and what happens when quality drops." },
        { lead: "Reporting.", text: "What you receive each week or month, and who your point of contact is." },
        { lead: "Data security.", text: "How access to your systems is granted and removed, and what confidentiality agreements apply." },
        { lead: "Transparent pricing and terms.", text: "What the monthly price includes, minimum commitments, notice periods, and replacement terms." },
      ],
    },

    h2("cost", "How much does a VA agency in the Philippines cost?"),
    p("Costs depend on the model. Platforms charge a subscription and you pay the worker directly. Staff leasing firms charge a monthly fee per person on top of salary, from $99 to $500 a month among the companies above that publish it. Managed agencies usually quote a single monthly price that includes recruitment, supervision, and reporting."),
    p(
      "Compare the total monthly cost, including your own management time, rather than the hourly rate alone. For worked examples, read ",
      { text: "customer service outsourcing cost and pricing", href: "/blog/customer-support-outsourcing-cost" },
      "."
    ),

    h2("choosing", "Choosing the right VA agency"),
    p("Start with how much management you want to keep. If you have time to train and supervise, a platform or leasing firm can cost less. If you want the work done without managing it, choose a managed VA agency with a record you can check."),
    {
      type: "cta",
      title: "Want a managed virtual assistant?",
      text: "Book a 15 minute consultation. Tell us the tasks and hours you need covered, and we will tell you how we would set it up.",
    },
  ],
  faq: [
    {
      q: "What is the best VA agency in the Philippines?",
      a: "There is no single best VA agency for everyone. Managed agencies such as Imperium Solutions, MyOutDesk, Stealth Agents, and Outsource Access suit owners who want the assistant supervised for them. Leasing firms such as Remote Staff, Penbrothers, and VirtualStaff.ph suit owners who will manage the person themselves. OnlineJobs.ph suits direct hiring.",
    },
    {
      q: "How do I find a trusted VA agency in the Philippines?",
      a: "Check public reviews and a job success record, a registered business with an address, how the agency recruits and trains, who supervises the assistant, what reporting you receive, how data access is controlled, and what the contract includes.",
    },
    {
      q: "What is the difference between a VA agency and hiring a freelancer?",
      a: "A freelancer is one person you find, train, and manage yourself. A managed VA agency recruits, trains, schedules, and supervises the assistant and replaces them if needed, so you spend less time managing.",
    },
    {
      q: "How much does a virtual assistant from the Philippines cost?",
      a: "It depends on the model. Job platforms charge a subscription plus the worker's pay, leasing firms add a monthly fee per person to the salary, and managed agencies quote one monthly price. Compare the total cost, including your own management time.",
    },
    {
      q: "Can a VA from the Philippines work US, UK, or Australian hours?",
      a: "Yes. Philippine-based assistants commonly work US and UK hours, and Australian and New Zealand hours overlap closely with the normal Philippine working day.",
    },
  ],
  related: [
    { href: "/services/virtual-assistant-services", title: "Virtual assistant agency", text: "Managed VAs for inbox, calendar, CRM, and executive support." },
    { href: "/offshore-staffing-philippines", title: "Offshore staffing in the Philippines", text: "Why businesses choose a managed offshore team." },
  ],
};
