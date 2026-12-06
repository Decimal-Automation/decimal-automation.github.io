import { engagement } from '../data/siteData';
import SectionHeading from '../components/SectionHeading';

const descriptions = [
  'Identifies business opportunities and transformation roadmap',
  'Recommends technology, architecture and solutions',
  'Evaluates current manufacturing maturity',
  'Creates enterprise and plant architecture',
  'Implements manufacturing digital solutions',
  'Connects IT, OT and enterprise systems',
  'Upgrades and transforms legacy systems',
  'Improves production and operational performance',
  'Operates and supports manufacturing technology',
  'Introduces AI, GenAI and emerging technologies',
];

export default function Approach() {
  return (
    <main className="inner-page">
      <section className="inner-hero">
        <div className="eyebrow dark">HOW WE ENGAGE <span>OUR APPROACH</span></div>
        <h1>From business challenge to <em>lasting outcomes.</em></h1>
        <p>A flexible engagement lifecycle that meets your organisation wherever it is on its transformation journey.</p>
      </section>

      <section className="section approach-section">
        <SectionHeading
          eyebrow="A PRACTICAL TRANSFORMATION LIFECYCLE"
          title="The right expertise at every step."
        />
        <div className="engagement-grid">
          {engagement.map((item, index) => (
            <article className="engagement-card" key={item}>
              <span className="engagement-number">{String(index + 1).padStart(2, '0')}</span>
              <div className="engagement-copy">
                <h3>{item}</h3>
                <p>{descriptions[index]}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
