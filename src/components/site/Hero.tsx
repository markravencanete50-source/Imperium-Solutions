import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { industries } from "@/lib/content";
import { Icon } from "./icons";
import BgImage from "./BgImage";

// Home hero: one photograph across the full width, an even navy overlay, and the type on top.
// Industries with work on record sit in a panel inside the overlay (no slideshow).
const delivered = industries.filter((i) => i.tag === "Delivered");

const d = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

export default function Hero({ children }: { children?: ReactNode }) {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <BgImage
          className="hero-bg"
          src="/images/model.webp"
          alt="Black over-ear headphones beside a laptop keyboard on a dark desk"
          position="center 40%"
          preload
        />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="wrap hero-inner">
          <p className="hero-eyebrow" data-load="" style={d(0.05)}>
            Offshore teams in the Philippines
          </p>
          <h1 id="hero-title" data-load="" style={d(0.1)}>
            Managed customer support, VA, <span className="hl">and back office teams</span>
          </h1>
          <p className="lede" data-load="" style={d(0.2)}>
            An{" "}
            <Link className="textlink" href="/offshore-staffing-philippines">
              offshore team in the Philippines
            </Link>{" "}
            for US and international businesses. You set the standards and hours. Imperium recruits, trains, and
            supervises the team.
          </p>
          <div className="actions" data-load="" style={d(0.3)}>
            <Link className="btn btn--amber" href="/contact">
              Book a 15 minute consultation
            </Link>
            <Link className="btn btn--ghost" href="/contact#estimate">
              Request an estimate
            </Link>
          </div>
          <div className="hero-panel" data-load="" style={d(0.4)}>
            <p>Industries with work on record</p>
            <ul className="plain hero-chips">
              {delivered.map((ind) => (
                <li key={ind.key}>
                  <Link href="/industries">{ind.name}</Link>
                </li>
              ))}
              <li>
                <Link href="/industries" className="is-more">
                  Every industry accepted
                  <Icon name="arrow" size={16} />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>
      {children ? (
        <section className="band--raise hero-stats" aria-label="Upwork track record">
          <div className="wrap">{children}</div>
        </section>
      ) : null}
    </>
  );
}
