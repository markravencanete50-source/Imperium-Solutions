import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { CtaBand, PageHero, RelatedLinks } from "@/components/site/bits";
import { Results, StatStrip } from "@/components/site/sections";

export const metadata: Metadata = pageMetadata("/results");

export default function Page() {
  return (
    <>
      <PageHero
        title="Results you can check"
        lede="Every figure here comes from our public Upwork profile: 100% Job Success across 27 jobs."
        image="/images/h-saas.webp"
        imageAlt="Analytics dashboard with charts on a dark screen"
      />
      <Breadcrumbs path="/results" />
      <section className="band band--raise statband" aria-label="Upwork track record">
        <div className="wrap">
          <StatStrip />
        </div>
      </section>
      <Results />
      <RelatedLinks
        tone="raise"
        items={[
          { href: "/testimonials", title: "Testimonials", text: "Client reviews quoted word for word from Upwork." },
          { href: "/services", title: "Services", text: "The front office and back office work behind these results." },
        ]}
      />
      <CtaBand />
    </>
  );
}
