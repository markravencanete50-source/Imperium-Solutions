import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import Faq from "@/components/seo/Faq";
import { CtaBand, PageHero, RelatedLinks } from "@/components/site/bits";
import { Compare, IconCards, Split } from "@/components/site/blocks";
import { Results, StatStrip } from "@/components/site/sections";
import Timeline from "@/components/site/Timeline";
import { site } from "@/lib/content";
import { offshoreFaq } from "@/lib/seo/faq";
import { pageMetadata } from "@/lib/seo/metadata";

// Landing page for "offshore agency", "offshore staffing Philippines", and related searches.
// Every claim is backed by the public Upwork profile or by what the other pages already say.
// Copy rules: no em dashes, emojis, or decorative symbols.

const PATH = "/offshore-staffing-philippines";

export const metadata: Metadata = pageMetadata(PATH);

export default function Page() {
  return (
    <>
      <PageHero
        title="Offshore staffing agency in the Philippines"
        lede="Managed customer support, virtual assistant, and back office teams for US, UK, and international businesses. Top Rated on Upwork with 100% Job Success."
        image="/images/front.webp"
        imageAlt="A support headset with a microphone beside a laptop in a home office"
      />
      <Breadcrumbs path={PATH} />
      <section className="band band--raise statband" aria-label="Upwork track record">
        <div className="wrap">
          <StatStrip />
        </div>
      </section>

      <Split
        id="what-is-an-offshore-agency"
        title="What is an offshore staffing agency?"
        image="/images/about.webp"
        imageAlt="A home office desk with a monitor in front of a bay window"
      >
        <p>
          <strong>
            Imperium Solutions is an offshore staffing agency in the Philippines. We recruit, train, schedule, and
            supervise customer support, virtual assistant, and back office teams that work on your hours.
          </strong>{" "}
          Imperium is a Top Rated agency on Upwork, with 100% Job Success across 27 jobs and more than 4,900 hours
          delivered since 2020.
        </p>
        <p>
          An offshore staffing agency builds and runs a team in another country that works for your business remotely.
          Some agencies only find candidates and leave the management to you. A managed agency, like Imperium, also
          runs the daily operation: scheduling, supervision, quality checks, coaching, and reporting.
        </p>
        <p>
          You decide the responsibilities, the coverage hours, and the service standards. We run the team against them
          and report back every week.
        </p>
      </Split>

      <IconCards
        id="why-the-philippines"
        title="Why businesses choose the Philippines for offshore support"
        tone="raise"
        cols={4}
        items={[
          {
            icon: "users",
            title: "Customer service experience",
            text: "The Philippines is one of the largest outsourcing destinations in the world, with a deep pool of people who have worked in support and back office roles.",
          },
          {
            icon: "chat",
            title: "Clear English",
            text: "English is an official language and is used in business, schools, and government, so support reads naturally to US and UK customers.",
          },
          {
            icon: "clock",
            title: "Coverage on your clock",
            text: (
              <>
                The team works the shift that matches your market: daytime, evening, or overnight.{" "}
                <Link href="/services#coverage">See how coverage hours work</Link>.
              </>
            ),
          },
          {
            icon: "trend",
            title: "Lower cost than hiring locally",
            text: (
              <>
                Offshore teams usually cost less than the same team in the US or UK.{" "}
                <Link href="/contact#estimate">Request an estimate</Link> for your scope.
              </>
            ),
          },
        ]}
      />

      <section className="band band--tight-bottom" aria-labelledby="top-rated">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="top-rated">One of the Top Rated offshore agencies in the Philippines on Upwork</h2>
            <p>
              Upwork gives Top Rated status to agencies with consistently strong job success and client feedback.
              Imperium holds it: 100% Job Success across 27 completed jobs, more than 4,900 hours delivered, on Upwork
              since 2020, with a team of 11 to 50 people.
            </p>
          </div>
          <p className="after-block">
            The work on record includes more than 900 hours of round the clock live chat for a crypto and fintech
            company, 835 hours of project management for college education marketing, sales support for a UK real
            estate brokerage, and customer success for an AI software company. See{" "}
            <Link href="/results">our results page</Link>, read{" "}
            <Link href="/testimonials">client reviews quoted word for word</Link>, or open the{" "}
            <a href={site.upworkUrl} target="_blank" rel="noopener">
              Upwork agency profile
            </a>
            .
          </p>
        </div>
      </section>
      <Results />

      <IconCards
        id="offshore-services"
        title="Offshore services we run from the Philippines"
        lede="We accept every industry. Each service has its own page with what is included and the work on record."
        tone="raise"
        items={[
          {
            icon: "headset",
            title: "Customer support",
            text: "Live chat, email, and voice support, ticket management, onboarding and account help, follow ups, and escalations.",
            href: "/services/outsourced-customer-support",
            more: "Outsourced customer support",
          },
          {
            icon: "calendar",
            title: "Virtual assistance and administration",
            text: "CRM and data work, inbox and calendar management, sales administration, lead follow ups, and executive assistance.",
            href: "/services/virtual-assistant-services",
            more: "Virtual assistant services",
          },
          {
            icon: "clipboard",
            title: "Project management and operations",
            text: "Project tracking, team coordination, workflow management, process documentation, and reporting.",
            href: "/services/back-office-operations",
            more: "Back office and operations",
          },
        ]}
      />

      <Compare
        id="managed-vs-freelancer"
        title="Managed offshore team or a freelancer?"
        left={{
          title: "Freelancer",
          items: [
            "One person you find, train, schedule, and check yourself",
            "If they are away, the work stops",
            "You manage the person, not the result",
          ],
        }}
        right={{
          title: "Managed offshore team",
          items: [
            "Recruitment and training included",
            "Scheduling and daily supervision included",
            "Quality assurance and weekly reporting included",
            "You manage results, not people",
          ],
        }}
      >
        If your support load has outgrown one person,{" "}
        <Link href="/blog/signs-saas-company-needs-outsourced-customer-support">these seven signs</Link> will help you
        decide whether it is time to bring in a managed team. For a step by step plan, read{" "}
        <Link href="/blog/how-to-hire-offshore-team-philippines">how to hire an offshore team in the Philippines</Link>,
        or compare <Link href="/blog/offshore-vs-nearshore-vs-onshore-support">offshore, nearshore, and onshore support</Link>.
      </Compare>

      <Timeline />

      <Faq
        items={offshoreFaq}
        path={PATH}
        tone="ink"
        title="Offshore staffing questions"
        lede="What businesses ask before they hire an offshore team in the Philippines."
      />
      <RelatedLinks
        tone="raise"
        items={[
          { href: "/blog/customer-service-outsourcing-philippines", title: "Customer service outsourcing in the Philippines", text: "Costs, benefits, and how to choose a provider." },
          { href: "/results", title: "Results", text: "The engagements and Upwork figures behind the Top Rated status." },
          { href: "/how-it-works", title: "How it works", text: "What you provide, what we manage, and the full 90 day plan." },
        ]}
      />
      <CtaBand />
    </>
  );
}
