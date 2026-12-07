import { offerings } from "../data/siteData";
import SectionHeading from "../components/SectionHeading";
import {
  Factory,
  Workflow,
  Network,
  Database,
  BrainCircuit,
  ShieldCheck,
  Gauge,
  Settings,
  Activity,
  Zap,
  Boxes,
  ChartNoAxesCombined,
} from "lucide-react";

const offeringIcons = [
  Factory,
  Workflow,
  Network,
  Database,
  BrainCircuit,
  ShieldCheck,
  Gauge,
  Settings,
  Activity,
  Zap,
  Boxes,
  ChartNoAxesCombined,
];

export default function Offerings() {
  return (
    <main className="inner-page">
      <section className="inner-hero">
        <div className="eyebrow dark">
          OUR OFFERINGS <span>BUSINESS VALUE</span>
        </div>

        <h1>
          Focused offerings. <em>Measurable impact.</em>
        </h1>

        <p>
          Packaged transformation capabilities designed around the outcomes
          manufacturers need most.
        </p>
      </section>

      <section className="section">
        <SectionHeading
          eyebrow="SERVICE OFFERINGS"
          index=""
          title="Turn manufacturing ambition into operational value."
        />

        <div className="offerings-page-grid">
          {offerings.map(([name, value], i) => {
            const Icon = offeringIcons[i % offeringIcons.length];

            return (
              <article key={name} className="offering-card">
                <div className="offering-card-top">
                  <div className="offering-icon">
                    <Icon size={25} strokeWidth={1.7} />
                  </div>
                  <span className="offering-number">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3>{name}</h3>
                <p>{value}</p>

                <div className="offering-card-line" />
              </article>
            );
          })}
        </div>
      </section>

      <section className="positioning">
        <div>
          <span>LEVEL 1</span>
          <h2>Foundation services</h2>
          <p>
            MES/MOM · Automation & OT · IT-OT integration · Manufacturing
            infrastructure · Industrial cybersecurity
          </p>
        </div>

        <div>
          <span>LEVEL 2</span>
          <h2>Transformation services</h2>
          <p>
            Industrial IoT · Data platforms · AI/ML · Digital twins · PLM ·
            Supply chain transformation
          </p>
        </div>

        <div>
          <span>LEVEL 3</span>
          <h2>Business outcomes</h2>
          <p>
            Manufacturing excellence · Production optimisation · Quality ·
            Energy · Predictive and autonomous operations
          </p>
        </div>
      </section>
    </main>
  );
}
