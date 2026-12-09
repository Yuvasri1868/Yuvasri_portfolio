import Section from "./Section";
import Reveal from "./Reveal";
import { skills } from "../data/portfolio";

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills" intro="What I work with, grouped by purpose.">
      <dl className="skills">
        {skills.map((s) => (
          <Reveal key={s.group}>
            <div className="skill-row">
              <dt>{s.group}</dt>
              <dd>
                {s.items.map((i) => <span className="chip" key={i}>{i}</span>)}
              </dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
