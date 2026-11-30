"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Icon, type IconName } from "./icons";

// Animated explainer: how Imperium runs a client's operation, in four scenes that play in order.
// The step titles and lines are always visible text; the stage on the right is an illustration (aria-hidden).
// Scenes use CSS keyframes whose resting state is the finished frame, so reduced motion shows every scene complete.
// The progress bar drives the autoplay: when its animation ends, the next step starts. Paused off screen and on hover.

const STEP_MS = 6500;

const steps: { title: string; line: string; icon: IconName }[] = [
  { title: "You set the standards", line: "Hours, channels, tone, and what gets escalated to you.", icon: "clipboard" },
  { title: "We build your team", line: "Recruited, trained on your brief, and scheduled to your hours.", icon: "users" },
  { title: "Your customers get answers", line: "The team works the queue while a team lead checks quality.", icon: "chat" },
  { title: "You get the weekly report", line: "Volume, response times, quality scores, and next steps.", icon: "chart" },
];

const i = (n: number) => ({ "--i": n }) as CSSProperties;

function SceneBrief() {
  const rows: [string, string][] = [
    ["Hours", "Mon to Fri, 8am to 8pm Eastern"],
    ["Channels", "Live chat, email, and phone"],
    ["Tone", "Friendly, first name basis"],
    ["Escalate", "Refunds and complaints go to you"],
  ];
  return (
    <div className="ops-scene">
      <div className="ops-head">
        <Icon name="file" size={18} />
        Your service brief
      </div>
      <ul className="plain ops-brief">
        {rows.map(([k, v], n) => (
          <li key={k} className="ops-in" style={i(n)}>
            <span className="ops-k">{k}</span>
            <span className="ops-v">{v}</span>
            <span className="ops-tick ops-pop" style={i(n + 0.6)}>
              <Icon name="check" size={14} />
            </span>
          </li>
        ))}
      </ul>
      <div className="ops-foot ops-in" style={i(4.4)}>
        <Icon name="shield" size={16} /> Brief approved. Handed to your team lead.
      </div>
    </div>
  );
}

function SceneTeam() {
  const people = [
    { ini: "TL", role: "Team lead" },
    { ini: "A1", role: "Support agent" },
    { ini: "A2", role: "Support agent" },
    { ini: "VA", role: "Virtual assistant" },
  ];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  return (
    <div className="ops-scene">
      <div className="ops-head">
        <Icon name="users" size={18} />
        Your team
      </div>
      <ul className="plain ops-team">
        {people.map((p, n) => (
          <li key={p.ini} className="ops-in" style={i(n * 0.5)}>
            <span className="ops-av">{p.ini}</span>
            <span className="ops-role">{p.role}</span>
            <span className="ops-train">
              <i className="ops-grow" style={i(n * 0.5 + 0.4)} />
            </span>
            <span className="ops-chip ops-pop" style={i(n * 0.5 + 2.4)}>
              Trained
            </span>
          </li>
        ))}
      </ul>
      <div className="ops-week">
        {days.map((d, n) => (
          <div key={d} className="ops-day">
            <span>{d}</span>
            <i className="ops-shift ops-grow-y" style={i(4 + n * 0.25)} />
          </div>
        ))}
      </div>
    </div>
  );
}

function SceneQueue() {
  const msgs: { ch: IconName; text: string; done: string; esc?: boolean }[] = [
    { ch: "chat", text: "Where is my order?", done: "Answered" },
    { ch: "mail", text: "Can I change my plan?", done: "Answered" },
    { ch: "phone", text: "Question about my invoice", done: "Resolved" },
    { ch: "mail", text: "I want a refund", done: "Escalated to you", esc: true },
  ];
  return (
    <div className="ops-scene">
      <div className="ops-head">
        <Icon name="inbox" size={18} />
        Customer queue
        <span className="ops-live">
          <i /> Live
        </span>
      </div>
      <ul className="plain ops-queue">
        {msgs.map((m, n) => (
          <li key={m.text} className="ops-slide" style={i(n * 1.1)}>
            <span className="ops-ch">
              <Icon name={m.ch} size={16} />
            </span>
            <span className="ops-msg">{m.text}</span>
            <span className={`ops-chip ops-pop${m.esc ? " is-esc" : ""}`} style={i(n * 1.1 + 0.8)}>
              {m.done}
            </span>
          </li>
        ))}
      </ul>
      <div className="ops-foot ops-in" style={i(5)}>
        <Icon name="eye" size={16} /> Team lead reviewed every reply for quality.
      </div>
    </div>
  );
}

function SceneReport() {
  const bars = [52, 68, 61, 80, 74];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  return (
    <div className="ops-scene">
      <div className="ops-head">
        <Icon name="chart" size={18} />
        Weekly report
        <span className="ops-tag">Example</span>
      </div>
      <div className="ops-chart">
        {bars.map((h, n) => (
          <div key={days[n]} className="ops-col">
            <i className="ops-bar ops-grow-y" style={{ ...i(n * 0.3), height: `${h}%` }} />
            <span>{days[n]}</span>
          </div>
        ))}
      </div>
      <ul className="plain ops-kpis">
        {[
          ["Conversations", "Handled"],
          ["Response times", "Tracked"],
          ["Quality scores", "Reviewed"],
        ].map(([k, v], n) => (
          <li key={k} className="ops-in" style={i(2 + n * 0.4)}>
            <span className="ops-k">{k}</span>
            <span className="ops-v">
              <Icon name="check" size={14} /> {v}
            </span>
          </li>
        ))}
      </ul>
      <div className="ops-foot ops-in" style={i(3.8)}>
        <Icon name="calendar" size={16} /> Weekly call with you to agree next steps.
      </div>
    </div>
  );
}

const scenes = [SceneBrief, SceneTeam, SceneQueue, SceneReport];

export default function OpsStory() {
  const [step, setStep] = useState(0);
  const [cycle, setCycle] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) el.setAttribute("data-play", "");
        else el.removeAttribute("data-play");
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = (n: number) => {
    setStep(n);
    setCycle((c) => c + 1);
  };
  const next = () => go((step + 1) % steps.length);
  const Scene = scenes[step];

  return (
    <section className="band" id="how-we-run-it" aria-labelledby="ops-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="ops-title">How Imperium runs your operation</h2>
          <p>From your brief to your weekly report. You decide the standards, we run the team and show you the work.</p>
        </div>
        <div className="ops" ref={ref} style={{ "--step-ms": `${STEP_MS}ms` } as CSSProperties}>
          <ol className="plain ops-steps">
            {steps.map((s, n) => (
              <li key={s.title}>
                <button
                  type="button"
                  className={`ops-step${n === step ? " is-on" : ""}${n < step ? " is-done" : ""}`}
                  aria-current={n === step ? "step" : undefined}
                  onClick={() => go(n)}
                >
                  <span className="ops-num">
                    <Icon name={s.icon} size={20} />
                  </span>
                  <span className="ops-txt">
                    <span className="ops-t">
                      {n + 1}. {s.title}
                    </span>
                    <span className="ops-l">{s.line}</span>
                  </span>
                  <span className="ops-prog" aria-hidden="true">
                    {n === step ? <i key={cycle} onAnimationEnd={next} /> : null}
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <div className="ops-stage" aria-hidden="true">
            <div className="ops-window">
              <div className="ops-dots">
                <i />
                <i />
                <i />
                <span>Imperium operations</span>
              </div>
              <Scene key={`${step}-${cycle}`} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
