import { Factory, Workflow, Database, BrainCircuit, Settings2, ShieldCheck, Gauge, Leaf, Network } from 'lucide-react';

export const serviceGroups = [
 { icon: Workflow, title: 'Manufacturing Strategy & Digital Transformation', outcome: 'A clear transformation roadmap linked to business benefits.', items: ['Manufacturing digital maturity assessment','Industry 4.0 / Industry 5.0 assessment','Smart factory strategy and roadmap','Digital transformation consulting','Manufacturing operating model transformation','Plant digitalisation roadmap','Technology landscape assessment','Manufacturing process re-engineering'] },
 { icon: Factory, title: 'Manufacturing Operations Management (MOM/MES)', items: ['MES/MOM strategy and consulting','MES architecture and solution design','MES implementation and global rollout','MES application support and maintenance','MES upgrade and migration','Electronic Batch Records (EBR)','MES performance engineering','MES validation and compliance','MES application managed services'] },
 { icon: Settings2, title: 'Industrial Automation & OT Services', items: ['SCADA implementation and support','SCADA migration','Industrial automation architecture','Machine connectivity','OT infrastructure support'] },
 { icon: Database, title: 'Manufacturing Data Engineering & Industrial Intelligence', items: ['Manufacturing data strategy','Industrial data architecture','Industrial historian implementation','Cross-plant benchmarking','Manufacturing dashboards','Industrial data platform managed services'] },
 { icon: BrainCircuit, title: 'Artificial Intelligence & Generative AI for Manufacturing', outcome: 'Move from reactive manufacturing operations towards predictive and intelligent operations.', items: ['AI readiness assessment','Predictive maintenance','Predictive quality','Production optimisation','AI-based OEE improvement','Golden Batch identification','Energy consumption prediction','Process parameter optimisation','Machine anomaly detection','AI-based root cause analysis','AI-powered maintenance assistants'] },
 { icon: ShieldCheck, title: 'Manufacturing Quality & Compliance', items: ['Manufacturing quality analytics','Statistical Process Control (SPC)','Non-conformance management','Electronic quality records','Regulatory compliance management','21 CFR Part 11 compliance','Computer System Validation (CSV)','Audit management','Quality traceability'] },
 { icon: Gauge, title: 'Asset Performance & Maintenance Management', items: ['Enterprise Asset Management (EAM)','Computerised Maintenance Management System (CMMS)','Asset performance management','Reliability engineering','Equipment health monitoring','Failure analysis'] },
 { icon: ShieldCheck, title: 'Industrial Cybersecurity', items: ['OT cybersecurity assessment','IEC 62443 compliance'] },
 { icon: Leaf, title: 'Sustainability & Energy Management', items: ['Manufacturing energy assessment','Energy monitoring systems','Energy consumption analytics','Carbon footprint monitoring','Scope 1, 2 and 3 emissions reporting','Energy optimisation','Waste management digitalisation','Sustainable manufacturing analytics','ESG reporting platforms'] }
];
export const groups = [
 ['Manufacturing Consulting','Strategy, maturity assessment, transformation roadmap'],
 ['Digital Factory & Manufacturing Operations','MES/MOM, automation, IoT, IT-OT integration'],
 ['Manufacturing Intelligence & AI','Data platforms, AI/ML, analytics, digital twins'],
 ['Manufacturing Enterprise Transformation','ERP, supply chain, quality, EAM, sustainability'],
 ['Manufacturing Managed Services','IT/OT support, application support, infrastructure operations, cybersecurity']
];
export const engagement = ['Consulting','Advisory','Assessment','Design','Implementation','Integration','Modernisation','Optimisation','Managed Services','Innovation'];
export const offerings = [
 ['Smart Factory Transformation','Connected and intelligent factories'],['MES/MOM Excellence','Improved production execution'],['Manufacturing AI Transformation','AI-driven operational improvements'],['OT Infrastructure Excellence','Reliable and standardised OT infrastructure'],['IT-OT Convergence','Connected enterprise and shop floor'],['Manufacturing Data Intelligence','Real-time operational intelligence'],['Digital Plant Operations','Standardised global plant operations'],['Manufacturing Cybersecurity','Secure industrial environments'],['Predictive Asset Management','Improved asset reliability'],['Manufacturing Sustainability','Energy and carbon optimisation'],['Global MES Rollout Factory','Faster multi-plant MES deployment'],['Manufacturing Technology Managed Services','Continuous operations and support']
];
export const capabilities = [
 [Network,'Connected operations','Bring people, processes, machines and enterprise systems together.'],
 [BrainCircuit,'Industrial intelligence','Turn operational data into insight and predictive decisions.'],
 [Gauge,'Performance at scale','Improve throughput, quality, reliability and energy performance.']
];
