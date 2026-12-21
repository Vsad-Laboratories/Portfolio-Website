import type { CSSProperties } from "react";

import { capabilities } from "@/content/capabilities";
import { methodSteps } from "@/content/method";

export function ApproachSection() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="section">
      <div className="wrap">
        <div className="approach-grid">
          <div className="approach-left" data-reveal>
            <p className="eyebrow">Approach</p>
            <h2 id="approach-title" className="h2">
              Method over noise<span className="dot">.</span>
            </h2>
            <p className="body-copy">
              Full-stack technical depth paired with a strict engineering loop. The same
              standard from first sketch to shipped binary.
            </p>

            <div className="capabilities">
              {capabilities.map((capability) => (
                <div key={capability.id} className="capability">
                  <h3 className="capability-name">{capability.name}</h3>
                  <p className="capability-copy">{capability.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <ol className="steps">
            {methodSteps.map((step, index) => (
              <li
                key={step.id}
                className="step"
                data-reveal
                style={{ "--reveal-delay": `${index * 90}ms` } as CSSProperties}
              >
                <span className="step-index" aria-hidden="true">
                  {step.index}
                </span>
                <div>
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-summary">{step.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
