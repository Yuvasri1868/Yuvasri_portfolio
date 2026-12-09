import { ArrowDown, Download, Mail } from "lucide-react";
import { profile } from "../data/portfolio";
import { GithubIcon, LinkedinIcon } from "./Icons";
import SafeLink from "./SafeLink";
import HeroPortrait from "./HeroPortrait";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-name">{profile.name}</p>
          <h1 className="hero-title">{profile.headline}</h1>
          <p className="hero-sub">{profile.title}</p>
          <p className="hero-intro">{profile.intro}</p>
          <div className="btn-row">
            <a href="#projects" className="btn btn-dark">View my work <ArrowDown size={16} /></a>
            <a href={profile.resume} download="Yuvasri_S_Resume.pdf" className="btn btn-outline"><Download size={16} /> Download resume</a>
            <a href="#contact" className="btn btn-ghost"><Mail size={16} /> Contact me</a>
          </div>
          <div className="social">
            <SafeLink href={profile.github} label="GitHub profile" className="icon-btn"><GithubIcon /></SafeLink>
            <SafeLink href={profile.linkedin} label="LinkedIn profile" className="icon-btn"><LinkedinIcon /></SafeLink>
          </div>
        </div>
        <div className="hero-art"><HeroPortrait /></div>
      </div>
    </section>
  );
}