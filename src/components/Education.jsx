import Section from "./Section";
import Reveal from "./Reveal";
import { education } from "../data/portfolio";

export default function Education() {
  return (
    <Section id="education" title="Education">
      <ol className="timeline">
        {education.map((e, i) => (
          <Reveal key={e.title} delay={i * 70}>
            <li className="tl-item">
              <span className="tl-dot" aria-hidden="true" />
              <div className="tl-top">
                <h3 className="h3">{e.title}</h3>
                {e.period && <span className="muted small">{e.period}</span>}
              </div>
              <p className="body tight">{e.place}</p>
              <p className="score">{e.detail}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
