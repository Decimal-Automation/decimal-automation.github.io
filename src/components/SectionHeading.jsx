export default function SectionHeading({eyebrow,index,title,description}) {
 return <div className="section-heading"><div className="eyebrow dark">{eyebrow}<span>{index}</span></div><h2>{title}</h2>{description&&<p>{description}</p>}</div>;
}
