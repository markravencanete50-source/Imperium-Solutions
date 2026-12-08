import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Faq from "@/components/seo/Faq";
import JsonLd from "@/components/seo/JsonLd";
import { CtaBand, PageHero, RelatedLinks } from "@/components/site/bits";
import Coverage from "@/components/site/Coverage";
import { Model, StatStrip } from "@/components/site/sections";
import { IconCards, ProofCards, Split } from "@/components/site/blocks";
import { industries, site } from "@/lib/content";
import { ogImageAlt, ogImageUrl } from "@/lib/seo/config";
import { seoPages } from "@/lib/seo/pages";
import { servicePageGraph } from "@/lib/seo/schema";
import { getServicePage, servicePagePath, servicePages } from "@/lib/seo/servicePages";

// One page per service line. Copy lives in src/lib/seo/servicePages.ts.
const splitImage: Record<string, { src: string; alt: string }> = {
  "customer-support": { src: "/images/about.webp", alt: "A home office desk with a monitor in front of a bay window" },
  "virtual-assistance": { src: "/images/front.webp", alt: "A support headset with a microphone beside a laptop in a home office" },
  "project-operations": { src: "/images/about.webp", alt: "A home office desk with a monitor in front of a bay window" },
};

// With cacheComponents, `dynamicParams` is not allowed, so an unknown slug is rejected with notFound().
export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return {};
  const path = servicePagePath(page);
  const fullTitle = `${page.title} | ${site.name}`;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description: page.description,
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: ogImageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: page.description,
      images: [{ url: ogImageUrl, alt: ogImageAlt }],
    },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) notFound();
  const others = servicePages.filter((p) => p.slug !== page.slug);

  return (
    <>
      <JsonLd data={servicePageGraph(page)} />
      <PageHero title={page.h1} lede={page.lede} image={page.image.src} imageAlt={page.image.alt} />
      <nav className="crumbs" aria-label="Breadcrumb">
        <div className="wrap">
          <ol className="plain">
            <li>
              <Link href="/">{seoPages["/"].crumb}</Link>
            </li>
            <li>
              <Link href="/services">{seoPages["/services"].crumb}</Link>
            </li>
            <li aria-current="page">{page.crumb}</li>
          </ol>
        </div>
      </nav>
      <Split id="overview" title={`${page.crumb}, managed for you`} image={splitImage[page.serviceId].src} imageAlt={splitImage[page.serviceId].alt}>
        <p>
          <strong>{page.answer[0]}</strong> {page.answer[1]}
        </p>
        <p>
          You define the responsibilities, the coverage hours, the service standards, and one point of contact. The
          first 90 days follow <Link href="/how-it-works">the same plan for every engagement</Link>.
        </p>
      </Split>
      <IconCards
        id="included"
        title="What is included"
        tone="raise"
        cols={page.included.length === 4 ? 2 : 3}
        items={page.included.map((it) => ({ icon: it.icon, title: it.lead.replace(/\.$/, ""), text: it.text }))}
      />
      <Model />
      <ProofCards id="record" title="Work on record" lede="Imperium is one of the Top Rated agencies in the Philippines on Upwork." items={page.proof} tone="raise">
        See <Link href="/results">our results</Link>, read <Link href="/testimonials">client reviews</Link>, or check every
        figure on the{" "}
        <a href={site.upworkUrl} target="_blank" rel="noopener">
          Upwork agency profile
        </a>
        .
      </ProofCards>
      <section className="band" aria-labelledby="who">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="who">Who it is for</h2>
            <p>{page.fit}</p>
          </div>
          <div className="chips">
            {industries.map((i) => (
              <Link key={i.key} href="/industries">
                {i.name}
              </Link>
            ))}
          </div>
          <h3 className="other-title">Other services</h3>
          <div className="chips">
            {others.map((o) => (
              <Link key={o.slug} href={servicePagePath(o)}>
                {o.h1}
              </Link>
            ))}
            <Link href="/offshore-staffing-philippines">Offshore staffing in the Philippines</Link>
          </div>
        </div>
      </section>
      <section className="band band--raise statband" aria-label="Upwork track record">
        <div className="wrap">
          <StatStrip />
        </div>
      </section>
      {page.serviceId === "customer-support" ? <Coverage /> : null}
      <Faq
        items={page.faq}
        path={servicePagePath(page)}
        tone={page.serviceId === "customer-support" ? "raise" : "ink"}
        title="Common questions"
        lede={`Short answers about ${page.crumb.toLowerCase()}.`}
        jsonLd={false}
      />
      <RelatedLinks items={page.related} tone={page.serviceId === "customer-support" ? "ink" : "raise"} />
      <CtaBand />
    </>
  );
}
