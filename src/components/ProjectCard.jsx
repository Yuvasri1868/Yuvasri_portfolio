import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./Icons";
import SafeLink from "./SafeLink";

export default function ProjectCard({ project }) {
  const { title, subtitle, status, points, tags, github } = project;
  return (
    <article className="card project">
      <div className="project-top">
        <div>
          <h3 className="h3 project-title">{title}</h3>
          <p className="muted small">{subtitle}</p>
        </div>
        {status && <span className="status"><i /> {status}</span>}
      </div>
      <ul className="points">
        {points.map((p) => <li key={p}>{p}</li>)}
      </ul>
      <div className="tags">{tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
      <SafeLink href={github} label={`${title} on GitHub`} className="btn btn-outline btn-sm project-btn">
        <GithubIcon size={16} /> View on GitHub <ArrowUpRight size={15} />
      </SafeLink>
    </article>
  );
}
