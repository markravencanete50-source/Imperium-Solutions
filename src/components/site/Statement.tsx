import BgImage from "./BgImage";

/** The closing statement over a photograph. Static text: no scroll effects that leave words greyed out. */
export default function Statement() {
  return (
    <section className="statement" data-parallax-frame="" aria-label="Our promise">
      <BgImage
        className="st-bg"
        parallax="9"
        src="/images/model.webp"
        alt="Black over-ear headphones beside a laptop keyboard on a dark desk"
      />
      <div className="wrap">
        <p className="st-text">
          You focus on growing your business. <span className="amber">Imperium</span> manages the support operation.
        </p>
      </div>
    </section>
  );
}
