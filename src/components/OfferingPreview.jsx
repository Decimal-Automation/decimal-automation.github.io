import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "./SectionHeading";
import { offerings } from "../data/siteData";
export default function OfferingPreview() {
  return (
    <section className="section offering-preview">
      <SectionHeading
        eyebrow="SOLUTIONS THAT MOVE INDUSTRY FORWARD"
        index=""
        title="Make transformation real, at every scale."
        description="From foundational technology to enterprise-wide transformation, turn ambition into measurable operational value."
      />
      <div className="offering-list">
        {offerings.slice(0, 6).map(([name, value], i) => (
          <Link to="/offerings" className="offering-row" key={name}>
            <span>0{i + 1}</span>
            <div>
              <b>{name}</b>
              <small>{value}</small>
            </div>
            <ArrowUpRight />
          </Link>
        ))}
      </div>
      <Link className="all-offerings" to="/offerings">
        Explore all offerings <ArrowUpRight size={17} />
      </Link>
    </section>
  );
}
