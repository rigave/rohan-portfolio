import { ArrowDownRight, Mail, Sun } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__copy" data-reveal>
          <h1 className="hero__title" id="hero-title">
            <span className="hero__hello">Hi, I’m</span>
            <span className="hero__name">Rohan.</span>
          </h1>
          <p className="hero__lead">
            Visual experiences that communicate: graphic design and digital product development from Mumbai.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#work">
              View my work
              <ArrowDownRight size={20} strokeWidth={2} aria-hidden="true" />
            </a>
            <a className="btn btn--outline" href="#contact">
              <Mail size={18} strokeWidth={2} aria-hidden="true" />
              Get in touch
            </a>
          </div>
          <p className="hero__roles">
            Senior Graphic Designer <span aria-hidden="true">|</span> UI/UX Specialist{" "}
            <span aria-hidden="true">|</span> Full Stack Developer
          </p>
        </div>
        <div className="hero__visual" data-reveal>
          <figure className="hero-portrait">
            <div className="hero-portrait__frame">
              <img
                src="/portrait.png"
                width="483"
                height="608"
                alt="Illustrated portrait of Rohan B. Igave in a dark hoodie"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <span className="hero-portrait__seal" aria-hidden="true">
              <Sun size={28} strokeWidth={2.2} />
            </span>
          </figure>
        </div>
      </div>
    </section>
  );
}
