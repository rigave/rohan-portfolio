import { Check } from "lucide-react";
import { availableFor } from "../data/portfolio";

export default function Available() {
  return (
    <section className="section available" id="available" aria-labelledby="available-title">
      <div className="container available__inner">
        <div className="available__copy" data-reveal>
          <h2 id="available-title">Available for</h2>
          <p className="available__closing">Let’s build something that works.</p>
        </div>

        <ul className="available__list" data-reveal>
          {availableFor.map((item) => (
            <li key={item}>
              <span className="available__check" aria-hidden="true">
                <Check size={16} strokeWidth={2.5} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
