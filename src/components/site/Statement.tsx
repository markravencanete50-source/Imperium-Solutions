/** The closing statement over a photograph. Static text: no scroll effects that leave words greyed out. */
export default function Statement() {
  return (
    <section className="statement" data-parallax-frame="" aria-label="Our promise">
      <div className="st-bg" data-parallax="9" style={{ backgroundImage: "var(--img-model)" }} />
      <div className="wrap">
        <p className="st-text">
          You focus on growing your business. <span className="amber">Imperium</span> manages the support operation.
        </p>
      </div>
    </section>
  );
}
