// Home page FAQ. Every answer restates facts already shown elsewhere on the site.
// Plain text only (no markup) so the same strings feed the visible answers and the FAQPage JSON-LD.

import { site } from "@/lib/content";

export const homeFaq: { q: string; a: string }[] = [
  {
    q: "What does Imperium Solutions do?",
    a: "Imperium Solutions is an offshore agency in the Philippines that provides managed customer support, virtual assistance, and back office operations for US and international businesses. You set the responsibilities, coverage hours, and service standards. Imperium recruits, trains, supervises, and reports on the team.",
  },
  {
    q: "Where is your team based?",
    a: "The team is based in the Philippines and works the shift that matches your coverage hours, whether that is US Eastern, Central, or Pacific time or the United Kingdom. Imperium handles the scheduling, so you never manage the time difference yourself.",
  },
  {
    q: "How long does it take to launch a team?",
    a: "Every engagement follows the same 90 day plan. Days 1 to 30 cover requirements, staffing, training, go live, and KPIs. Days 31 to 60 stabilize quality and workflows. Days 61 to 90 review performance with you. Timelines depend on project scope and staffing requirements.",
  },
  {
    q: "What do you need from me to get started?",
    a: "A point of contact, your requirements, coverage hours, system access, any product documentation you have, and your approval of the service standards. If your processes are not documented yet, Imperium can help organize them.",
  },
  {
    q: "What hours and time zones can the team cover?",
    a: "Coverage can be business hours, extended hours, or round the clock, for US Eastern, Central, and Pacific time and for the United Kingdom. Your exact coverage windows are written into the service standards before launch.",
  },
  {
    q: "Which industries do you work with?",
    a: "Imperium accepts every industry. Delivered work includes real estate, crypto and fintech, education, and software. Healthcare, property management, and ecommerce are supported, and any compliance requirements are scoped with you before launch.",
  },
  {
    q: "How can I check your track record?",
    a: `Our figures come from our public Upwork profile, where Imperium is one of the Top Rated agencies in the Philippines: Top Rated agency status, 100% Job Success across 27 jobs, and more than 4,900 hours delivered. You can read each client rating at ${site.upworkUrl}`,
  },
];

// FAQ on /offshore-staffing-philippines. Same rule: every answer is visible on that page.
export const offshoreFaq: { q: string; a: string }[] = [
  {
    q: "What is an offshore staffing agency?",
    a: "An offshore staffing agency recruits, trains, and manages a team in another country that works for your business remotely. With a managed agency like Imperium, you set the work and the standards, and the agency handles hiring, scheduling, supervision, quality checks, and reporting.",
  },
  {
    q: "Is Imperium Solutions based in the Philippines?",
    a: "Yes. Imperium Solutions Inc. runs its teams from the Philippines. The team works the shift that matches your coverage hours for US Eastern, Central, or Pacific time or the United Kingdom.",
  },
  {
    q: "Why is Imperium one of the top offshore agencies in the Philippines?",
    a: `Imperium holds Top Rated agency status on Upwork, with 100% Job Success across 27 jobs, more than 4,900 hours delivered, and a profile active since 2020. Upwork awards Top Rated status from client feedback and job success, and every figure is public at ${site.upworkUrl}`,
  },
  {
    q: "What work can an offshore team in the Philippines handle?",
    a: "Live chat, email, and voice customer support, ticket management, onboarding help, CRM and data work, inbox and calendar management, lead follow ups, executive assistance, project tracking, workflow management, and reporting.",
  },
  {
    q: "How much does an offshore team in the Philippines cost?",
    a: "Cost depends on the number of people, coverage hours, channels, and how complex the work is. Request an estimate with your requirements and Imperium will reply with a quote for your scope.",
  },
  {
    q: "How is a managed offshore team different from hiring a freelancer?",
    a: "A freelancer is one person you hire and manage yourself. A managed offshore team comes with recruitment, training, scheduling, supervision, quality assurance, staffing coordination, and weekly reporting, so you manage outcomes instead of people.",
  },
];
