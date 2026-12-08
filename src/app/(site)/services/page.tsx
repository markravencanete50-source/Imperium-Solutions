import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { CtaBand, PageHero, RelatedLinks } from "@/components/site/bits";
import Coverage from "@/components/site/Coverage";
import { Model, Services } from "@/components/site/sections";
import { servicePagePath, servicePages } from "@/lib/seo/servicePages";

export const metadata: Metadata = pageMetadata("/services");

export default function Page() {
  return (
    <>
      <PageHero
        title="Front office and back office, managed for you"
        lede="Customer support, virtual assistance, and operations work, run by a team Imperium recruits, trains, and supervises."
        image="/images/about.webp"
        imageAlt="A home office desk with a monitor in front of a bay window"
      />
      <Breadcrumbs path="/services" />
      <Services />
      <RelatedLinks
        tone="raise"
        items={servicePages.map((p) => ({ href: servicePagePath(p), title: p.h1, text: p.lede }))}
      />
      <Model />
      <Coverage tone="raise" />
      <RelatedLinks
        items={[
          { href: "/results", title: "Results", text: "100% Job Success on Upwork. See the engagements on record." },
          { href: "/offshore-staffing-philippines", title: "Offshore staffing in the Philippines", text: "How a managed offshore team works and why businesses choose the Philippines." },
        ]}
      />
      <CtaBand />
    </>
  );
}
