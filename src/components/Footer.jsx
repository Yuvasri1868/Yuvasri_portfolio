import { ArrowUp } from "lucide-react";
import { navLinks, profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-name">{profile.name}</p>
          <p className="small">AI & Machine Learning · Software Engineering</p>
        </div>
        <nav className="footer-links" aria-label="Footer">
          {navLinks.map((l) => <a key={l.id} href={`#${l.id}`}>{l.label}</a>)}
        </nav>
        <a href="#top" className="to-top" aria-label="Back to top"><ArrowUp size={16} /> Top</a>
      </div>
      <div className="container footer-bottom small">© {new Date().getFullYear()} {profile.name}. Designed and built with React.</div>
    </footer>
  );
}
