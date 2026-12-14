import { DIVISIONS } from "@/lib/content";

export type ServicePage = {
  slug: string; divisionId: string; title: string; metaTitle: string; metaDescription: string;
  intro: string; offer: string[]; process: string[];
};

export const SERVICE_PAGES: ServicePage[] = [
  { slug: "software-business-systems-kenya", divisionId: "technology",
    title: "Software and business systems for organisations across Kenya",
    metaTitle: "Software & Business Systems Development in Kenya",
    metaDescription: "Custom software, business systems, workflow automation and systems integration for organisations across Kenya from Ronica Merchants Limited.",
    intro: "We plan and build software and business systems that fit how your organisation works, and connect them to the tools you already use.",
    offer: ["Software and business systems development", "Workflow automation", "Systems integration", "IT asset and inventory management", "Digital transformation", "Technology consultancy"],
    process: ["We review your current processes and requirements", "We agree the scope, timeline and deliverables with you", "We build, test and hand over the system", "We support your team after launch"] },
  { slug: "network-ict-installation-kenya", divisionId: "infrastructure",
    title: "Network and ICT installation across Kenya",
    metaTitle: "Network & ICT Installation Services in Kenya",
    metaDescription: "Network infrastructure, ICT equipment installation and configuration, systems maintenance and technical support for organisations across Kenya.",
    intro: "We plan, install and maintain the networks and ICT equipment your teams rely on every day.",
    offer: ["Network infrastructure", "ICT equipment installation and configuration", "Office technology infrastructure", "Infrastructure assessment", "Systems maintenance", "Technical support"],
    process: ["We assess your site and current setup", "We propose a design and a clear quotation", "We install and configure the equipment", "We document the work and provide ongoing support"] },
  { slug: "ict-equipment-supply-kenya", divisionId: "procurement",
    title: "ICT and institutional equipment supply across Kenya",
    metaTitle: "ICT Equipment Supply for Organisations in Kenya",
    metaDescription: "Supply of computers, ICT accessories and office and institutional equipment to organisations across Kenya, matched to your specifications.",
    intro: "We source ICT and institutional equipment that matches your specifications, quantities and delivery timelines.",
    offer: ["ICT equipment and accessories", "Office and institutional equipment", "Strategic sourcing", "General commercial procurement", "Supply chain support"],
    process: ["Share your specifications or bill of quantities", "We source and confirm pricing and availability", "We deliver to your location", "We provide documentation for your records"] },
  { slug: "business-process-consulting-kenya", divisionId: "business",
    title: "Business process consulting for organisations across Kenya",
    metaTitle: "Business Process Improvement & Consulting in Kenya",
    metaDescription: "Business process improvement, workflow design, operational efficiency and enterprise systems consulting for organisations across Kenya.",
    intro: "We help organisations simplify their processes, remove bottlenecks and choose systems that support the way they work.",
    offer: ["Business process improvement", "Business workflow design", "Operational efficiency solutions", "Enterprise systems", "Technical consultancy", "Organisational support solutions"],
    process: ["We map how work flows today", "We identify delays, duplication and risks", "We recommend practical improvements", "We support you while changes are put in place"] },
];

export const getDivision = (id: string) => DIVISIONS.find((d) => d.id === id)!;
