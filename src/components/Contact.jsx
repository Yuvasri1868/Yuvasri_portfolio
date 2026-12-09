import { Mail, Phone } from "lucide-react";
import Reveal from "./Reveal";
import SafeLink from "./SafeLink";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { profile } from "../data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal>
          <h2 className="contact-title">Have an idea? Let's build something meaningful.</h2>
          <div className="btn-row">
            <a className="btn btn-light" href={`mailto:${profile.email}?subject=Hello%20Yuvasri`}><Mail size={16} /> Email me</a>
            <SafeLink className="btn btn-line-light" href={profile.linkedin} label="LinkedIn"><LinkedinIcon size={16} /> LinkedIn</SafeLink>
            <SafeLink className="btn btn-line-light" href={profile.github} label="GitHub"><GithubIcon size={16} /> GitHub</SafeLink>
          </div>
          <div className="contact-details">
            <a href={`mailto:${profile.email}`}><Mail size={16} /> {profile.email}</a>
            <a href={`tel:${profile.phoneHref}`}><Phone size={16} /> {profile.phone}</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
