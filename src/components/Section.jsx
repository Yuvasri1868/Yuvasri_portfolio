import Reveal from "./Reveal";

// Editorial layout: heading sits in a left column, content on the right.
export default function Section({ id, title, intro, children }) {
  return (
    <section id={id} className="section">
      <div className="container split">
        <header className="split-head">
          <Reveal>
            <h2 className="h2">{title}</h2>
            {intro && <p className="muted small">{intro}</p>}
          </Reveal>
        </header>
        <div className="split-body">{children}</div>
      </div>
    </section>
  );
}
