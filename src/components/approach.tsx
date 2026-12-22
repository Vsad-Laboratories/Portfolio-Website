import { SectionHead } from "@/components/ui/section-head";
import { capabilities } from "@/content/capabilities";
import { methodSteps } from "@/content/method";

export function ApproachSection() {
  return (
    <section id="approach" className="section approach-section" aria-labelledby="approach-title">
      <div className="wrap">
        <SectionHead
          id="approach-title"
          index="03"
          label="Approach"
          title={
            <>
              Method over noise<span className="accent">.</span>
            </>
          }
        >
          Full-stack technical depth paired with a strict engineering loop. The
          same standard from first sketch to shipped binary — principled design,
          rigorous testing, complete ownership.
        </SectionHead>

        <ul className="capability-grid">
          {capabilities.map((item, index) => (
            <li key={item.id} className="capability">
              <span className="capability-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="capability-name">{item.name}</h3>
              <p className="capability-desc">{item.summary}</p>
              <p className="capability-tags">{item.tags.join(" · ")}</p>
            </li>
          ))}
        </ul>

        <div className="process-block">
          <div className="process-head">
            <h3 className="block-title">Process</h3>
            <p className="process-note">Four steps · the same standard every time</p>
          </div>

          <ol className="process-list">
            {methodSteps.map((step) => (
              <li key={step.id} className="process-step">
                <span className="process-index">{step.index}</span>
                <h4 className="process-title">{step.title}</h4>
                <p className="process-desc">{step.summary}</p>
              </li>
            ))}
          </ol>
        </div>

        <blockquote className="doctrine">
          <p className="doctrine-quote">
            &ldquo;Evidence over intentions; report failures{" "}
            <span className="accent">plainly</span>.&rdquo;
          </p>
          <cite className="doctrine-cite">Operating doctrine · VSAD</cite>
        </blockquote>
      </div>
    </section>
  );
}
