import { Ear, PackageCheck, PenTool } from "lucide-react";
import { principles, processSteps, type PrincipleIcon } from "../data/portfolio";

const ICONS = {
  listen: Ear,
  design: PenTool,
  deliver: PackageCheck,
} satisfies Record<PrincipleIcon, typeof Ear>;

export default function Process() {
  return (
    <section className="section process" id="process" aria-labelledby="process-title">
      <div className="container">
        <div className="section-head process__head" data-reveal>
          <h2 id="process-title">A clear process, start to finish.</h2>
        </div>

        <div className="process__approach" data-reveal>
          {principles.map((principle) => {
            const Icon = ICONS[principle.icon];
            return (
              <article key={principle.id} className="principle">
                <div className="principle__head">
                  <span className="principle__icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={2} />
                  </span>
                  <h3>{principle.title}</h3>
                </div>
                <p>{principle.body}</p>
              </article>
            );
          })}
        </div>

        <ol className="process__steps" aria-label="Project steps" data-reveal>
          {processSteps.map((step, index) => (
            <li key={step.id} className="step">
              <span className="step__num num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{step.name}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
