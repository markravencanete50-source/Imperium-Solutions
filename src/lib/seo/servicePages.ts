// One page per service line, rendered by src/app/(site)/services/[slug]/page.tsx.
// Every fact here is already on the site (services, results, industries) or on the public Upwork profile.
import type { IconName } from "@/components/site/icons";

// Copy rules: no em dashes, emojis, or decorative symbols. Descriptions are 140 to 160 characters.

export type ServicePage = {
  slug: string;
  /** The `id` of the matching entry in seoServices (services.ts), so /services can link here. */
  serviceId: "customer-support" | "virtual-assistance" | "project-operations";
  /** Title tag. The site template appends " | Imperium Solutions". */
  title: string;
  /** Breadcrumb and link name. */
  crumb: string;
  h1: string;
  lede: string;
  description: string;
  serviceType: string;
  modified: string;
  image: { src: string; alt: string };
  /** The answer first paragraph. The first sentence is bold on the page. */
  answer: [string, string];
  included: { lead: string; text: string; icon: IconName }[];
  /** Work on record for this service line, from the results page and the Upwork profile. */
  proof: string[];
  fit: string;
  faq: { q: string; a: string }[];
  related: { href: string; title: string; text: string }[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "outsourced-customer-support",
    serviceId: "customer-support",
    title: "Customer Support Outsourcing in the Philippines",
    crumb: "Customer support",
    h1: "Customer and technical support outsourcing in the Philippines",
    lede: "Live chat, email, voice, and tier 1 and tier 2 technical support for SaaS, ecommerce, and fintech companies, run by a managed team on your hours. Business hours, extended hours, or round the clock.",
    description:
      "Customer and technical support outsourcing from a Top Rated agency in the Philippines: live chat, email, voice, and SaaS support, managed on your hours.",
    serviceType: "Customer support outsourcing",
    modified: "2026-12-06",
    image: { src: "/images/front.webp", alt: "A support headset with a microphone beside a laptop in a home office" },
    answer: [
      "Imperium Solutions is a customer support outsourcing agency in the Philippines that runs managed support teams for SaaS, ecommerce, fintech, and other US, UK, and international businesses.",
      "The team answers live chat, email, and voice, manages tickets, and escalates what needs you, while Imperium handles hiring, training, scheduling, supervision, and quality checks.",
    ],
    included: [
      { icon: "chat", lead: "Live chat, email, and voice.", text: "Customers get a clear answer on the channel they chose." },
      { icon: "users", lead: "Inquiries, onboarding, and account help.", text: "New customers get set up, and existing ones get unstuck." },
      { icon: "ticket", lead: "Ticket management and follow ups.", text: "Every request is logged, followed up, and closed." },
      { icon: "database", lead: "Tier 1 and tier 2 technical support.", text: "Tier 1 covers login and account access, how-to questions, and basic troubleshooting. Tier 2 goes deeper: reproducing issues, checking settings and integrations, and resolving known problems, with true bugs passed to your engineers with steps to reproduce." },
      { icon: "shield", lead: "Escalations.", text: "Issues that need your team reach the right person with the context attached." },
      { icon: "clock", lead: "Coverage on your hours.", text: "Business hours, extended hours, or round the clock, for US Eastern, Central, Pacific, or UK time." },
    ],
    proof: [
      "More than 900 hours of round the clock, multi agent live chat for a crypto and fintech company, covering transaction inquiries, verification, escalations, and shift coordination.",
      "Customer success for an AI software company, rated 5 stars.",
      "Zendesk consultation for a client who wrote that they look forward to hiring us as their point of contact for Zendesk work.",
    ],
    fit: "Software and SaaS, crypto and fintech, ecommerce, and property management teams use outsourced support most, and every industry is accepted. Compliance requirements, where they apply, are scoped with you before launch.",
    faq: [
      {
        q: "What does outsourced customer support include?",
        a: "Live chat, email, and voice support, customer inquiries, onboarding and account help, ticket management, follow ups, and escalations. Imperium also recruits, trains, schedules, and supervises the team and reports on performance every week.",
      },
      {
        q: "Do you offer SaaS customer support outsourcing?",
        a: "Yes. SaaS is one of the industries we support most. The team handles product questions, onboarding, account and billing help, and tier 1 and tier 2 technical support inside your help desk, and escalates confirmed bugs and engineering issues to your team with the context attached.",
      },
      {
        q: "Do you offer tier 1 and tier 2 technical support?",
        a: "Yes. Tier 1 covers login and account access, how-to questions, and basic troubleshooting. Tier 2 handles deeper issues: reproducing problems, checking settings and integrations, and resolving known issues. Confirmed bugs go to your engineers with steps to reproduce, so your developers only see what needs code.",
      },
      {
        q: "Is Imperium a customer support agency in the Philippines?",
        a: "Yes. Imperium Solutions is a managed outsourcing agency based in Cagayan de Oro, Philippines, and one of the Top Rated agencies in the Philippines on Upwork, with 100% Job Success across 27 jobs.",
      },
      {
        q: "Can the support team cover nights and weekends?",
        a: "Yes. Coverage can be business hours, extended hours, or round the clock. The team in the Philippines works the shift that matches your customers' time zone, and the exact windows are written into the service standards before launch.",
      },
      {
        q: "Which help desk tools can the team use?",
        a: "The team works inside the tools you already use, with the access you grant. Our record includes Zendesk work, and other help desks and CRMs are covered during training before go live.",
      },
      {
        q: "How fast can outsourced support start?",
        a: "Every engagement follows the same 90 day plan: launch in days 1 to 30, stabilize in days 31 to 60, and review in days 61 to 90. Actual timelines depend on scope and staffing requirements.",
      },
    ],
    related: [
      {
        href: "/blog/signs-saas-company-needs-outsourced-customer-support",
        title: "7 signs you need outsourced support",
        text: "How a SaaS company can tell when it is time.",
      },
      {
        href: "/blog/customer-service-outsourcing-philippines",
        title: "Customer service outsourcing in the Philippines",
        text: "Costs, benefits, and how to choose a provider.",
      },
      {
        href: "/blog/customer-support-outsourcing-cost",
        title: "What outsourced support costs",
        text: "Illustrative hourly ranges, a cost comparison, and how to work out ROI.",
      },
    ],
  },
  {
    slug: "virtual-assistant-services",
    serviceId: "virtual-assistance",
    title: "Virtual Assistant Agency in the Philippines",
    crumb: "Virtual assistance",
    h1: "A managed virtual assistant agency in the Philippines",
    lede: "Inbox, calendar, CRM, sales admin, and executive assistance, handled by managed virtual assistants who work on your hours.",
    description:
      "Imperium is a Top Rated VA agency in the Philippines on Upwork. Managed virtual assistants for inbox, calendar, CRM, lead follow ups, and executive support.",
    serviceType: "Virtual assistant and administrative support",
    modified: "2026-12-06",
    image: { src: "/images/back.webp", alt: "Hands typing on a laptop at a desk by a window" },
    answer: [
      "Imperium Solutions is a virtual assistant agency in the Philippines that provides managed VAs for business owners, executives, and sales teams.",
      "They manage inboxes and calendars, keep the CRM clean, follow up on leads, and handle admin work, and Imperium trains, supervises, and quality checks them so you are not managing a freelancer.",
    ],
    included: [
      { icon: "calendar", lead: "Inbox and calendar.", text: "Email triaged, meetings booked, and appointments coordinated." },
      { icon: "database", lead: "CRM management and data organization.", text: "Records kept clean and up to date." },
      { icon: "trend", lead: "Sales administration and lead follow ups.", text: "Leads followed up on time and the pipeline kept current." },
      { icon: "briefcase", lead: "Executive assistance.", text: "Admin tasks, scheduling, and coordination for founders and leaders." },
    ],
    proof: [
      "466 hours as Operations Manager and CEO Assistant for one client, rated 5 stars.",
      "Administrative and sales support for a UK real estate brokerage.",
      "Top Rated agency status on Upwork, with 100% Job Success across 27 jobs.",
    ],
    fit: "Founders, executives, real estate teams, and sales teams use virtual assistants most, and every industry is accepted.",
    faq: [
      {
        q: "What can a virtual assistant from the Philippines do?",
        a: "Inbox and calendar management, appointment coordination, CRM management and data organization, sales administration, lead follow ups, and executive assistance.",
      },
      {
        q: "How is a managed virtual assistant different from a freelancer?",
        a: "A freelancer is one person you find, train, and check yourself. An Imperium virtual assistant comes with recruitment, training, scheduling, supervision, quality assurance, and weekly reporting.",
      },
      {
        q: "How do I choose a trusted VA agency in the Philippines?",
        a: "Check what you can verify: public client reviews and a job success record, a real business address, how the agency recruits and trains, who supervises the assistant, and what reporting you get. Imperium is one of the Top Rated agencies in the Philippines on Upwork, with 100% Job Success across 27 jobs and every review public.",
      },
      {
        q: "What is the best VA agency in the Philippines?",
        a: "The best VA agency is the one that fits your tasks, hours, and budget and can show a record you can check. If you want an assistant who is recruited, trained, and supervised for you rather than a freelancer you manage yourself, look for a managed VA agency with public reviews.",
      },
      {
        q: "Will my virtual assistant work in my time zone?",
        a: "Yes. The assistant works the hours you set, for US, UK, Australian, or New Zealand time, and Imperium handles the scheduling.",
      },
      {
        q: "How much does a virtual assistant cost?",
        a: "Cost depends on the hours, the tasks, and how many people you need. Request an estimate with your requirements and Imperium will reply with a quote for your scope.",
      },
    ],
    related: [
      { href: "/blog/best-va-agencies-philippines", title: "Best VA agencies in the Philippines", text: "Nine options compared, and how to choose one you can trust." },
      { href: "/services/back-office-operations", title: "Back office and operations", text: "Project tracking, workflows, documentation, and reporting." },
    ],
  },
  {
    slug: "back-office-operations",
    serviceId: "project-operations",
    title: "Back Office and Operations Outsourcing, Philippines",
    crumb: "Back office and operations",
    h1: "Back office and operations outsourcing",
    lede: "Project tracking, workflow management, process documentation, and reporting, run by a managed team from the Philippines.",
    description:
      "Back office and operations outsourcing from the Philippines: project tracking, workflow management, documentation, and reporting by a Top Rated managed team.",
    serviceType: "Project management and operations support",
    modified: "2026-11-30",
    image: { src: "/images/h-saas.webp", alt: "Analytics dashboard with charts on a dark screen" },
    answer: [
      "Imperium Solutions runs back office and operations teams from the Philippines that keep projects tracked, workflows documented, and reports on time.",
      "You set the processes and standards, and Imperium recruits, trains, supervises, and reports on the team that runs them.",
    ],
    included: [
      { icon: "clipboard", lead: "Project tracking and team coordination.", text: "Tasks, owners, and deadlines kept visible and current." },
      { icon: "workflow", lead: "Digital operations and workflow management.", text: "Recurring operational work run the same way every time." },
      { icon: "file", lead: "Process documentation.", text: "How the work is done, written down so it does not live in one person's head." },
      { icon: "chart", lead: "Weekly and monthly reporting.", text: "KPIs tracked, with weekly updates and a monthly operational review." },
    ],
    proof: [
      "835 hours of project management, digital operations, and support for college education marketing, across two 5 star engagements.",
      "466 hours as Operations Manager and CEO Assistant, rated 5 stars.",
      "Every figure is public on the Upwork agency profile.",
    ],
    fit: "Education, software, real estate, and growing service businesses use operations support most, and every industry is accepted.",
    faq: [
      {
        q: "What is back office outsourcing?",
        a: "Back office outsourcing hands the recurring internal work of a business, such as project tracking, data and CRM work, documentation, and reporting, to an outside team. With Imperium the team is managed for you, so you keep control of the standards without supervising each task.",
      },
      {
        q: "What if our processes are not documented yet?",
        a: "That is common. Imperium can help organize and document your processes during the launch phase, so the team and your own staff work from the same playbook.",
      },
      {
        q: "How do you report on operations work?",
        a: "You get weekly performance updates, KPI tracking, and a monthly operational review with recommendations.",
      },
    ],
    related: [
      { href: "/how-it-works", title: "How it works", text: "The first 90 days, step by step." },
      { href: "/services/outsourced-customer-support", title: "Outsourced customer support", text: "Live chat, email, and voice support on your hours." },
    ],
  },
];

export const getServicePage = (slug: string) => servicePages.find((p) => p.slug === slug);
export const servicePagePath = (p: ServicePage) => `/services/${p.slug}`;
export const servicePageFor = (serviceId: ServicePage["serviceId"]) => servicePages.find((p) => p.serviceId === serviceId);
