import { ArrowUp } from "lucide-react";
import { profile, socials } from "../data/portfolio";

const FOOTER_LINKS = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];

export default function Footer() {
  const liveSocials = socials.filter((item) => item.href.trim().length > 0);

  return (
    <footer className="site-footer" aria-labelledby="footer-title">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <a className="footer-brand" href="#home" aria-label="Rohan B. Igave, back to top">
            <span className="footer-brand__mark" aria-hidden="true">
              R
            </span>
            <span className="footer-brand__word" id="footer-title">
              Rohan<span>.</span>
            </span>
          </a>
          <p className="site-footer__tagline">{profile.role} in {profile.shortLocation}.</p>
        </div>

        <nav className="site-footer__nav" aria-label="Footer">
          {FOOTER_LINKS.map((link) => (
            <a key={link.id} href={`#${link.id}`}>
              {link.label}
            </a>
          ))}
        </nav>

        <a className="site-footer__top" href="#home">
          Back to top
          <ArrowUp size={16} strokeWidth={2} aria-hidden="true" />
        </a>
      </div>

      <div className="container site-footer__base">
        <p>All rights reserved © Rohan Igave 2026.</p>
        {liveSocials.length > 0 && (
          <ul className="site-footer__socials" aria-label="Social profiles">
            {liveSocials.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noreferrer noopener">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </footer>
  );
}
