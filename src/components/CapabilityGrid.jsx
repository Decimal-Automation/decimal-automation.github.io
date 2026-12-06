import { capabilities } from "../data/siteData";
import SectionHeading from "./SectionHeading";
export default function CapabilityGrid() {
  return (
    <section className="section capabilities" id="capabilities">
      <SectionHeading
        eyebrow="A CONNECTED APPROACH"
        index=""
        title="Discover how the right capabilities amplify your factory's potential."
      />
      <div className="capability-grid">
        {capabilities.map(([Icon, title, desc], i) => (
          <article className="capability" key={title}>
            <div className="cap-icon">
              <Icon size={34} strokeWidth={1.2} />
            </div>
            <span className="cap-index">0{i + 1}</span>
            <h3>{title}</h3>
            <p>{desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
