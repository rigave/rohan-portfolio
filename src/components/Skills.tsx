import { Clapperboard, Code, Palette, PenTool, Smartphone, Sparkles } from "lucide-react";
import { skills, type SkillIcon } from "../data/portfolio";

const ICONS = {
  palette: Palette,
  clapperboard: Clapperboard,
  code: Code,
  smartphone: Smartphone,
  pen: PenTool,
  sparkles: Sparkles,
} satisfies Record<SkillIcon, typeof Palette>;

export default function Skills() {
  return (
    <section className="section skills" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-head skills__head" data-reveal>
          <h2 id="skills-title">Six disciplines, one visual eye.</h2>
        </div>

        <div className="skills__grid" data-reveal>
          {skills.map((skill) => {
            const Icon = ICONS[skill.icon];
            return (
              <article key={skill.id} className={`skill-card skill-card--${skill.tone} skill-card--${skill.id}`}>
                <div className="skill-card__head">
                  <div className="skill-card__title">
                    <Icon size={24} strokeWidth={2} aria-hidden="true" />
                    <h3>{skill.title}</h3>
                  </div>
                  <span className="skill-card__level">{skill.level}</span>
                </div>

                <ul className="skill-card__tools" aria-label={`${skill.title} tools`}>
                  {skill.tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>

                <ul className="skill-card__focus" aria-label={`${skill.title} focus`}>
                  {skill.focus.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
