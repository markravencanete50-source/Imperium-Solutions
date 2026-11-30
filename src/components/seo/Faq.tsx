import { SectionHead } from "@/components/site/bits";
import { homeFaq } from "@/lib/seo/faq";
import { faqNode } from "@/lib/seo/schema";
import JsonLd from "./JsonLd";

/** Visible FAQ (details and summary, fully server rendered) with matching FAQPage JSON-LD. */
export default function Faq({
  items = homeFaq,
  path = "/",
  title = "Common questions",
  lede = "Short answers before you book a call.",
  tone = "mist",
  jsonLd = true,
}: {
  items?: { q: string; a: string }[];
  path?: string;
  title?: string;
  lede?: string;
  tone?: "mist" | "raise" | "ink";
  /** false when the page already puts the FAQPage node in its own graph. */
  jsonLd?: boolean;
} = {}) {
  return (
    <section className={tone === "ink" ? "band" : `band band--${tone}`} id="faq" aria-labelledby="faq-title">
      <div className="wrap">
        <SectionHead id="faq-title" title={title} lede={lede} />
        <div className="faq">
          {items.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
      {jsonLd ? <JsonLd data={faqNode(items, path)} /> : null}
    </section>
  );
}
