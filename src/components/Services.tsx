import { Clapperboard, Code, Palette, PenTool } from "lucide-react";
import { services, type ServiceIcon } from "../data/portfolio";

const ICONS = {
  palette: Palette,
  pen: PenTool,
  motion: Clapperboard,
  code: Code,
} satisfies Record<ServiceIcon, typeof Palette>;

export default function Services() {
  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head services__head" data-reveal>
          <h2 id="services-title">From brand mark to full-stack.</h2>
        </div>

        <div className="services__grid" data-reveal>
          {services.map((service) => {
            const Icon = ICONS[service.icon];
            return (
              <article key={service.id} className="service-card">
                <span className={`service-card__icon service-card__icon--${service.tone}`} aria-hidden="true">
                  <Icon size={24} strokeWidth={2} />
                </span>
                <div className="service-card__body">
                  <h3>{service.title}</h3>
                  <p>{service.body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
