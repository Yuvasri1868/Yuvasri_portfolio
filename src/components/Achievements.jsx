import { Award, Trophy } from "lucide-react";
import Reveal from "./Reveal";
import CountUp from "./CountUp";
import { stats, hackathons, certifications } from "../data/portfolio";

export default function Achievements() {
  return (
    <section id="journey" className="section">
      <div className="container">
        <Reveal>
          <h2 className="h2">Achievements & coding journey</h2>
          <p className="muted small">Consistent practice, shipped projects, and time spent in teams.</p>
        </Reveal>

        <div className="stats">
          {stats.map((s) => (
            <Reveal key={s.label + s.source}>
              <div className="stat">
                <div className="stat-value">{s.text ? s.text : <CountUp to={s.value} suffix={s.suffix} />}</div>
                <div className="stat-label">{s.label}</div>
                <div className="muted small">{s.source}</div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="grid-2 lists">
          <Reveal>
            <div className="card">
              <h3 className="h3 with-icon"><Trophy size={18} /> Hackathons</h3>
              <ul className="plain">{hackathons.map((h) => <li key={h}>{h}</li>)}</ul>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="card">
              <h3 className="h3 with-icon"><Award size={18} /> Certifications</h3>
              <ul className="plain">
                {certifications.map((c) => (
                  <li key={c.name}>
                    <strong>{c.name}</strong>
                    <span className="muted small">{c.by}{c.score ? ` · ${c.score}` : ""}{c.year ? ` · ${c.year}` : ""}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
