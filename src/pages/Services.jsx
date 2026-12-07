import { serviceGroups } from "../data/siteData";
import SectionHeading from "../components/SectionHeading";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
export default function Services() {
  return (
    <main className="inner-page">
      <section className="inner-hero">
        <div className="eyebrow dark">
          WHAT WE DO <span>OUR SERVICES</span>
        </div>
        <h1>
          Manufacturing transformation, <em>engineered end to end.</em>
        </h1>
        <p>
          Integrated consulting, engineering and technology services for the
          connected, intelligent factory.
        </p>
      </section>
      <section className="section service-catalogue">
        <SectionHeading
          eyebrow="OUR SERVICE CATALOGUE"
          index=""
          title="The capabilities to transform every layer of manufacturing."
        />
        <div className="catalogue-grid">
          {serviceGroups.map((s, i) => {
            const Icon = s.icon;
            return (
              <article className="catalogue-card" key={s.title}>
                <div className="catalogue-icon">
                  <Icon size={26} />
                  <span>{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h2>{s.title}</h2>
                {s.outcome && <p className="catalogue-outcome">{s.outcome}</p>}
                <ul>
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link to="/contact">
                  Discuss this service <ArrowUpRight size={16} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
