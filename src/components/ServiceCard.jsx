import { ArrowUpRight } from 'lucide-react';
export default function ServiceCard({service,index}) {
 const Icon=service.icon;
 return <article className="service-card"><div className="service-card-top"><div className="line-icon"><Icon size={28} strokeWidth={1.35}/></div><span>{String(index+1).padStart(2,'0')}</span></div><h3>{service.title}</h3><p>{service.outcome||service.items.slice(0,3).join(' · ')}</p><a href="/contact" aria-label={`Enquire about ${service.title}`}><ArrowUpRight size={18}/></a></article>;
}
