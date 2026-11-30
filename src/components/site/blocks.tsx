import type { ReactNode } from "react";
import Link from "next/link";
import { SectionHead, delay } from "./bits";
import { Icon, type IconName } from "./icons";

// Layout blocks that give the long pages structure: photo splits, icon cards, comparisons, proof, a marquee.
// Nothing here hides content before it animates; motion is a short slide or a hover response only.

/** A section whose photograph fills the background under a navy overlay, with the text on top. */
export function Split({
  id,
  title,
  image,
  imageAlt,
  flip = false,
  children,
}: {
  id?: string;
  title: string;
  image: string;
  imageAlt: string;
  flip?: boolean;
  tone?: "ink" | "raise";
  children: ReactNode;
}) {
  return (
    <section className={`band photo-sec on-dark${flip ? " photo-sec--flip" : ""}`} aria-labelledby={id}>
      <div className="photo-bg" role="img" aria-label={imageAlt} style={{ backgroundImage: image }} />
      <div className="photo-scrim" aria-hidden="true" />
      <div className="wrap">
        <div className="split-text" data-reveal="">
          <h2 id={id} className="sec-title">
            {title}
          </h2>
          <div className="split-body">{children}</div>
        </div>
      </div>
    </section>
  );
}

export type IconCard = { icon: IconName; title: string; text: ReactNode; href?: string; more?: string };

/** A grid of cards, each led by an icon. Cards with an href are links. */
export function IconCards({
  id,
  title,
  lede,
  items,
  cols = 3,
  tone = "ink",
}: {
  id?: string;
  title?: string;
  lede?: string;
  items: IconCard[];
  cols?: 2 | 3 | 4;
  tone?: "ink" | "raise";
}) {
  return (
    <section className={`band${tone === "raise" ? " band--raise" : ""}`} aria-labelledby={id}>
      <div className="wrap">
        {title ? <SectionHead id={id} title={title} lede={lede} /> : null}
        <ul className={`plain icards icards--${cols}`}>
          {items.map((it, i) => {
            const body = (
              <>
                <span className="icard-ico" aria-hidden="true">
                  <Icon name={it.icon} size={24} />
                </span>
                <h3 className="icard-title">{it.title}</h3>
                <p className="icard-text">{it.text}</p>
                {it.href ? (
                  <span className="icard-more">
                    {it.more ?? "Learn more"}
                    <Icon name="arrow" size={18} />
                  </span>
                ) : null}
              </>
            );
            return (
              <li key={it.title} data-reveal="" style={delay(i * 80)}>
                {it.href ? (
                  <Link className="icard is-link" href={it.href}>
                    {body}
                  </Link>
                ) : (
                  <div className="icard">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Two options side by side. The second one is the recommended one. */
export function Compare({
  id,
  title,
  lede,
  left,
  right,
  tone = "ink",
  children,
}: {
  id: string;
  title: string;
  lede?: string;
  left: { title: string; items: string[] };
  right: { title: string; items: string[] };
  tone?: "ink" | "raise";
  children?: ReactNode;
}) {
  return (
    <section className={`band${tone === "raise" ? " band--raise" : ""}`} aria-labelledby={id}>
      <div className="wrap">
        <SectionHead id={id} title={title} lede={lede} />
        <div className="compare">
          <div className="cmp" data-reveal="">
            <h3>{left.title}</h3>
            <ul className="plain cmp-list cmp-list--no">
              {left.items.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div className="cmp cmp--best" data-reveal="" style={delay(120)}>
            <span className="cmp-badge">Recommended</span>
            <h3>{right.title}</h3>
            <ul className="plain cmp-list">
              {right.items.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
        {children ? <div className="after-block">{children}</div> : null}
      </div>
    </section>
  );
}

/** Work on record as cards with a check mark. */
export function ProofCards({
  id,
  title,
  lede,
  items,
  tone = "ink",
  children,
}: {
  id: string;
  title: string;
  lede?: string;
  items: string[];
  tone?: "ink" | "raise";
  children?: ReactNode;
}) {
  return (
    <section className={`band${tone === "raise" ? " band--raise" : ""}`} aria-labelledby={id}>
      <div className="wrap">
        <SectionHead id={id} title={title} lede={lede} />
        <ul className="plain proofs">
          {items.map((p, i) => (
            <li key={p} className="proof" data-reveal="" style={delay(i * 80)}>
              <span className="proof-ico" aria-hidden="true">
                <Icon name="check" size={20} />
              </span>
              <span>{p}</span>
            </li>
          ))}
        </ul>
        {children ? <div className="after-block">{children}</div> : null}
      </div>
    </section>
  );
}

/** A slow scrolling strip of words. The copy is duplicated for the loop and hidden from screen readers. */
export function Marquee({ items, label }: { items: string[]; label: string }) {
  const row = (hidden: boolean) => (
    <ul className="plain marquee-row" aria-hidden={hidden || undefined}>
      {items.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  );
  return (
    <section className="marquee" aria-label={label}>
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
