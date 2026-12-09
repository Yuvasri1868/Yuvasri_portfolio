import { GraduationCap } from "lucide-react";

// Arched portrait with an offset gold outline and one small chip.
// Replace /public/yuvasri.jpg to change the photo.
export default function HeroPortrait() {
  return (
    <figure className="portrait">
      <span className="portrait-outline" aria-hidden="true" />
      <div className="portrait-frame">
        <img src="/yuvasri.jpg" alt="Portrait of Yuvasri S" width="520" height="650" fetchpriority="high" />
      </div>
      <figcaption className="chip-float chip-top">
        <GraduationCap size={16} />
        <span>B.E. CSE (AI & ML)</span>
      </figcaption>
    </figure>
  );
}