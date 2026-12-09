import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal>
          <h2 className="h2">Featured projects</h2>
          <p className="muted small">Things I've built to learn by doing.</p>
        </Reveal>
        <div className="grid-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 80}><ProjectCard project={p} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
