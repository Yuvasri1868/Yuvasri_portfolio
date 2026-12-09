import Section from "./Section";
import Reveal from "./Reveal";
import { about } from "../data/portfolio";

export default function About() {
  return (
    <Section id="about" title="About me">
      <Reveal>
        <p className="lead">{about[0]}</p>
        {about.slice(1).map((p, i) => <p key={i} className="body">{p}</p>)}
      </Reveal>
    </Section>
  );
}
