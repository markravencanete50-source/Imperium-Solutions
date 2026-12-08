import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { CtaBand, PageHero, RelatedLinks } from "@/components/site/bits";
import Statement from "@/components/site/Statement";
import { About } from "@/components/site/sections";

export const metadata: Metadata = pageMetadata("/about");

export default function Page() {
  return (
    <>
      <PageHero
        title="Your growth partner"
        lede="Imperium Solutions is a Top Rated offshore agency in the Philippines. We run customer support and back office teams for US and international businesses."
        image="/images/front.webp"
        imageAlt="A support headset with a microphone beside a laptop in a home office"
      />
      <Breadcrumbs path="/about" />
      <About />
      <Statement />
      <RelatedLinks
        tone="raise"
        items={[
          { href: "/offshore-staffing-philippines", title: "Offshore staffing in the Philippines", text: "Why businesses hire an offshore team, and why they choose us." },
          { href: "/results", title: "Results", text: "The engagements and Upwork figures on record." },
        ]}
      />
      <CtaBand />
    </>
  );
}
