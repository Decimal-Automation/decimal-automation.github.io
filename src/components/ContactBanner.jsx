import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedBlueBackground from './AnimatedBlueBackground';
export default function ContactBanner(){return <section className="contact-banner"><AnimatedBlueBackground compact/><div className="contact-banner-content"><div className="eyebrow hero-eyebrow">LET'S BUILD WHAT'S NEXT</div><h2>Ready to transform<br/>the way you <em>manufacture?</em></h2><p>Let's explore what intelligent manufacturing can make possible for your business.</p><Link className="button-white" to="/contact">Start a conversation <ArrowUpRight size={17}/></Link></div></section>}
