import type { Metadata } from "next";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import Faq from "@/components/seo/Faq";
import { pageMetadata } from "@/lib/seo/metadata";
import Hero from "@/components/site/Hero";
import Timeline from "@/components/site/Timeline";
import Industries from "@/components/site/Industries";
import Contact from "@/components/site/Contact";
import OpsStory from "@/components/site/OpsStory";
import { Marquee } from "@/components/site/blocks";
import { marqueeServices } from "@/lib/content";
import { Results, Services, StatStrip } from "@/components/site/sections";


export const metadata: Metadata = pageMetadata("/");

export default function HomePage() {
  return (
    <>
      <Breadcrumbs path="/" />
      <Hero>
        <StatStrip />
      </Hero>
      <Marquee items={marqueeServices} label="Work our teams run" />
      <Services />
      <OpsStory />
      <Timeline />
      <Results compact />
      <Industries compact />
      <Faq />
      <Contact />
    </>
  );
}
