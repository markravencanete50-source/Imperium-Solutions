import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import Faq from "@/components/seo/Faq";
import { CtaBand, PageHero, RelatedLinks } from "@/components/site/bits";
import { StatStrip } from "@/components/site/sections";
import { site } from "@/lib/content";
import { offshoreFaq } from "@/lib/seo/faq";
import { pageMetadata } from "@/lib/seo/metadata";

// Landing page for "offshore agency", "offshore staffing Philippines", and related searches.
// Every claim is backed by the public Upwork profile or by what the other pages already say.
// Copy rules: no em dashes, emojis, or decorative symbols.

const PATH = "/offshore-staffing-philippines";

export const metadata: Metadata = pageMetadata(PATH);

const toc = [
  { id: "what-is-an-offshore-agency", text: "What is an offshore staffing agency?" },
  { id: "why-the-philippines", text: "Why the Philippines" },
  { id: "top-rated", text: "Top Rated on Upwork" },
  { id: "offshore-services", text: "Offshore services we run" },
  { id: "managed-vs-freelancer", text: "Managed team or freelancer" },
  { id: "how-it-starts", text: "How a team starts" },
];

export default function Page() {
  return (
    <>
      <PageHero
        title="Offshore staffing agency in the Philippines"
        lede="Managed customer support, virtual assistant, and back office teams for US, UK, and international businesses. Top Rated on Upwork with 100% Job Success."
        image="var(--img-front)"
        imageAlt="A support headset with a microphone beside a laptop in a home office"
      />
      <Breadcrumbs path={PATH} />
      <section className="band band--raise statband" aria-label="Upwork track record">
        <div className="wrap">
          <StatStrip />
        </div>
      </section>
      <section className="band legal-page">
        <div className="wrap legal-grid">
          <nav className="toc post-toc" aria-label="On this page">
            <p>On this page</p>
            <ol className="plain">
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`}>{t.text}</a>
                </li>
              ))}
            </ol>
          </nav>
          <article className="prose post-prose">
            <p>
              <strong>
                Imperium Solutions is an offshore staffing agency in the Philippines. We recruit, train, schedule, and
                supervise customer support, virtual assistant, and back office teams that work on your hours.
              </strong>{" "}
              Imperium is a Top Rated agency on Upwork, with 100% Job Success across 27 jobs and more than 4,900 hours
              delivered since 2020.
            </p>

            <h2 id="what-is-an-offshore-agency">What is an offshore staffing agency?</h2>
            <p>
              An offshore staffing agency builds and runs a team in another country that works for your business
              remotely. Some agencies only find candidates and leave the management to you. A managed agency, like
              Imperium, also runs the daily operation: scheduling, supervision, quality checks, coaching, and reporting.
            </p>
            <p>
              You decide the responsibilities, the coverage hours, and the service standards. We run the team against
              them and report back every week.
            </p>

            <h2 id="why-the-philippines">Why businesses choose the Philippines for offshore support</h2>
            <ul>
              <li>
                <strong>Customer service experience.</strong> The Philippines is one of the largest outsourcing
                destinations in the world, with a deep pool of people who have worked in support and back office roles.
              </li>
              <li>
                <strong>Clear English.</strong> English is an official language and is used in business, schools, and
                government, so written and spoken support reads naturally to US and UK customers.
              </li>
              <li>
                <strong>Coverage on your clock.</strong> The team works the shift that matches your market, so a US
                business can have daytime, evening, or overnight cover.{" "}
                <Link href="/services#coverage">See how coverage hours work</Link>.
              </li>
              <li>
                <strong>Lower cost than hiring locally.</strong> Offshore teams usually cost less than building the same
                team in the US or UK. Your exact cost depends on scope, so{" "}
                <Link href="/contact#estimate">request an estimate</Link> for a quote.
              </li>
            </ul>

            <h2 id="top-rated">One of the Top Rated offshore agencies in the Philippines on Upwork</h2>
            <p>
              Upwork gives Top Rated status to agencies with consistently strong job success and client feedback.
              Imperium holds it, and every figure below is public, so you can check it before you call us.
            </p>
            <ul>
              <li>Top Rated agency status on Upwork</li>
              <li>100% Job Success across 27 completed jobs</li>
              <li>More than 4,900 hours delivered</li>
              <li>On Upwork since 2020, with a team of 11 to 50 people</li>
            </ul>
            <p>
              The work on record includes more than 900 hours of round the clock live chat for a crypto and fintech
              company, 835 hours of project management for college education marketing, sales support for a UK real
              estate brokerage, and customer success for an AI software company. See the details on{" "}
              <Link href="/results">our results page</Link>, read{" "}
              <Link href="/testimonials">client reviews quoted word for word</Link>, or open the{" "}
              <a href={site.upworkUrl} target="_blank" rel="noopener">
                Upwork agency profile
              </a>
              .
            </p>

            <h2 id="offshore-services">Offshore services we run from the Philippines</h2>
            <ul>
              <li>
                <strong>
                  <Link href="/services/outsourced-customer-support">Customer support.</Link>
                </strong>{" "}
                Live chat, email, and voice support, ticket management, onboarding
                and account help, follow ups, and escalations.
              </li>
              <li>
                <strong>
                  <Link href="/services/virtual-assistant-services">Virtual assistance and administration.</Link>
                </strong>{" "}
                CRM and data work, inbox and calendar
                management, sales administration, lead follow ups, and executive assistance.
              </li>
              <li>
                <strong>
                  <Link href="/services/back-office-operations">Project management and operations.</Link>
                </strong>{" "}
                Project tracking, team coordination, workflow
                management, process documentation, and reporting.
              </li>
            </ul>
            <p>
              Every service is described on <Link href="/services">the services page</Link>. We accept every industry,
              and <Link href="/industries">the industries page</Link> shows where the work has been delivered.
            </p>

            <h2 id="managed-vs-freelancer">Managed offshore team or a freelancer?</h2>
            <ul>
              <li>
                <strong>Freelancer:</strong> one person you find, train, schedule, and check yourself. If they are away,
                the work stops.
              </li>
              <li>
                <strong>Managed offshore team:</strong> recruitment, training, scheduling, supervision, quality
                assurance, and weekly reporting come with it. You manage results, not people.
              </li>
            </ul>
            <p>
              If your support load has outgrown one person,{" "}
              <Link href="/blog/signs-saas-company-needs-outsourced-customer-support">
                these seven signs
              </Link>{" "}
              will help you decide whether it is time to bring in a managed team.
            </p>

            <h2 id="how-it-starts">How an offshore team starts: the first 90 days</h2>
            <ul>
              <li>
                <strong>Days 1 to 30, launch.</strong> Define requirements, coordinate staffing, train the team, go live,
                and set KPIs.
              </li>
              <li>
                <strong>Days 31 to 60, stabilize.</strong> Monitor quality, coach the team, and improve workflows.
              </li>
              <li>
                <strong>Days 61 to 90, review.</strong> Review performance with you and recommend adjustments or
                expansion.
              </li>
            </ul>
            <p>
              The full plan, including what you provide and what we manage, is on{" "}
              <Link href="/how-it-works">how it works</Link>. Timelines depend on your scope and staffing needs. For a
              step by step plan, read{" "}
              <Link href="/blog/how-to-hire-offshore-team-philippines">how to hire an offshore team in the Philippines</Link>
              , or compare{" "}
              <Link href="/blog/offshore-vs-nearshore-vs-onshore-support">offshore, nearshore, and onshore support</Link>.
            </p>
          </article>
        </div>
      </section>
      <Faq
        items={offshoreFaq}
        path={PATH}
        tone="raise"
        title="Offshore staffing questions"
        lede="What businesses ask before they hire an offshore team in the Philippines."
      />
      <RelatedLinks
        items={[
          { href: "/results", title: "Results", text: "The engagements and Upwork figures behind the Top Rated status." },
          { href: "/services", title: "Services", text: "Front office and back office work, managed for you." },
        ]}
      />
      <CtaBand />
    </>
  );
}
