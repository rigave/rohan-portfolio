import { GraduationCap, Languages, MapPin, Palette, Sun } from "lucide-react";
import { profile } from "../data/portfolio";

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__copy" data-reveal>
          <h2 id="about-title">Creative vision, technical precision.</h2>
          <div className="about__prose">
            <p>
              Senior graphic designer at Unique Digital and developer with 5+ years creating identities
              and interfaces.
            </p>
            <p>
              Good design solves problems and connects people. Clear objectives guide projects.
            </p>
          </div>

          <ul className="about__facts" aria-label="Quick facts">
            <li>
              <MapPin size={20} strokeWidth={2} aria-hidden="true" />
              <span>{profile.shortLocation}</span>
            </li>
            <li>
              <GraduationCap size={20} strokeWidth={2} aria-hidden="true" />
              <span>{profile.education}</span>
            </li>
            <li>
              <Languages size={20} strokeWidth={2} aria-hidden="true" />
              <span>{profile.languages.join(", ")}</span>
            </li>
          </ul>
        </div>

        <div className="about__canvas" data-reveal>
          <div className="about__do">
            <span className="about__tile-mark" aria-hidden="true">
              <Palette size={22} strokeWidth={2} />
            </span>
            <span className="about__tile-line">Graphics, video, web, apps, AI.</span>
          </div>

          <div className="about__open">
            <span className="about__tile-mark" aria-hidden="true">
              <Sun size={22} strokeWidth={2} />
            </span>
            <span className="about__tile-line">{profile.availability}.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
