import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Faq from "@/components/seo/Faq";
import JsonLd from "@/components/seo/JsonLd";
import { CtaBand, PageHero, RelatedLinks } from "@/components/site/bits";
import Coverage from "@/components/site/Coverage";
import { StatStrip } from "@/components/site/sections";
import { site } from "@/lib/content";
import { ogImageAlt, ogImageUrl } from "@/lib/seo/config";
import { seoPages } from "@/lib/seo/pages";
import { servicePageGraph } from "@/lib/seo/schema";
import { getServicePage, servicePagePath, servicePages } from "@/lib/seo/servicePages";

// One page per service line. Copy lives in src/lib/seo/servicePages.ts.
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
      <PageHero title={page.h1} lede={page.lede} image={page.image.css} imageAlt={page.image.alt} />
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
      <section className="band legal-page">
        <div className="wrap legal-grid">
          <nav className="toc post-toc" aria-label="Other services">
            <p>Other services</p>
            <ol className="plain">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={servicePagePath(o)}>{o.h1}</Link>
                </li>
              ))}
              <li>
                <Link href="/offshore-staffing-philippines">Offshore staffing in the Philippines</Link>
              </li>
              <li>
                <Link href="/services">All services</Link>
              </li>
            </ol>
          </nav>
          <article className="prose post-prose">
            <p>
              <strong>{page.answer[0]}</strong> {page.answer[1]}
            </p>

            <h2 id="included">What is included</h2>
            <ul className="plain post-defs">
              {page.included.map((it) => (
                <li key={it.lead}>
                  <strong>{it.lead}</strong> {it.text}
                </li>
              ))}
            </ul>

            <h2 id="managed">Managed for you, not just staffed</h2>
            <p>
              You define the responsibilities, the coverage hours, the service standards, and one point of contact.
              Imperium handles recruitment, onboarding and training, scheduling and supervision, quality assurance,
              coaching and escalations, and weekly performance updates with a monthly review. The first 90 days follow{" "}
              <Link href="/how-it-works">the same plan for every engagement</Link>.
            </p>

            <h2 id="record">Work on record</h2>
            <ul>
              {page.proof.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p>
              Imperium is one of the Top Rated agencies in the Philippines on Upwork. See{" "}
              <Link href="/results">our results</Link>, read <Link href="/testimonials">client reviews</Link>, or
              check every figure on the{" "}
              <a href={site.upworkUrl} target="_blank" rel="noopener">
                Upwork agency profile
              </a>
              .
            </p>

            <h2 id="who">Who it is for</h2>
            <p>
              {page.fit} See <Link href="/industries">the industries we work with</Link>.
            </p>
          </article>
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
