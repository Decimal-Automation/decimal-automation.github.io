import { Activity, BrainCircuit, Factory, Network } from "lucide-react";
import SectionHeading from "./SectionHeading";

export default function FactoryNetwork() {
  return (
    <section className="network-section">
      <SectionHeading
        eyebrow="INTELLIGENCE IN EVERY LAYER"
        title="One connected view. A world of possibilities."
        description="Connect manufacturing systems, industrial data and intelligent applications into one ecosystem."
      />

      <div className="network-visual">
        <div className="network-rings">
          <i />
          <i />
          <i />

          <div className="network-core">
            <Factory size={38} />
            <b>
              SMART
              <br />
              FACTORY
            </b>
          </div>

          <div className="network-node node-a">
            <Activity />
            <span>
              Real-time
              <br />
              operations
            </span>
          </div>

          <div className="network-node node-b">
            <BrainCircuit />
            <span>
              Industrial
              <br />
              AI
            </span>
          </div>

          <div className="network-node node-c">
            <Network />
            <span>
              Connected
              <br />
              systems
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
