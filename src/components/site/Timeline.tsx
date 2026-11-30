import { SectionHead } from "./bits";
import { Icon, type IconName } from "./icons";

const stages: { to: number; days: string; title: string; text: string; icon: IconName }[] = [
  {
    to: 30,
    days: "Days 1 to 30",
    title: "Launch",
    icon: "flag",
    text: "Define requirements, staff, train, go live, set KPIs.",
  },
  {
    to: 60,
    days: "Days 31 to 60",
    title: "Stabilize",
    icon: "refresh",
    text: "Monitor quality, coach the team, improve workflows.",
  },
  {
    to: 90,
    days: "Days 61 to 90",
    title: "Review",
    icon: "chart",
    text: "Review performance with you and recommend changes or expansion.",
  },
];

/** The 90 day plan. Static: the line and the three stages are always fully drawn. */
export default function Timeline() {
  return (
    <section className="band band--raise" id="how-it-works" aria-labelledby="how-title">
      <div className="wrap">
        <SectionHead
          id="how-title"
          title="The first 90 days"
          lede="Every engagement follows the same plan, so you know what happens and when."
        />
        <ol className="plain tl">
          {stages.map((s) => (
            <li key={s.to} className="tile">
              <div className="tl-top">
                <div className="tl-num">
                  {s.to}
                </div>
                <Icon name={s.icon} size={28} />
              </div>
              <div className="tl-days">{s.days}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="note">Timelines depend on project scope and staffing requirements.</p>
      </div>
    </section>
  );
}
