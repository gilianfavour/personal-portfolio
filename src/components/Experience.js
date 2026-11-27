import React from 'react';
import { motion } from 'framer-motion';
import { MdFiberManualRecord } from 'react-icons/md';

const experiences = [
  {
    id: 1,
    role: "Full Stack Software Engineer",
    company: "Kendall Kitchen (Official Platform)",
    period: "2026",
    type: "Internship",
    points: [
      "Architected and built a decoupled full-stack online food ordering, corporate feeding subscription, and catering reservation system",
      "Engineered responsive customer frontend using Next.js, TypeScript, React, and Tailwind CSS with real-time menu browsing and checkout",
      "Developed a robust Laravel REST API backend with Sanctum authentication, Spatie permissions, and custom business logic",
      "Integrated Filament v5 administrative management dashboard for real-time inventory tracking and automated daily financial reconciliation",
    ],
    tags: ["Next.js", "Laravel", "TypeScript", "Tailwind CSS", "Filament v5", "MySQL", "REST API"],
    color: "#9b7daa",
  },
  {
    id: 2,
    role: "Junior Flutter Developer & ERPNext Engineer",
    company: "TECHWISE SOLUTIONS",
    period: "Aug 2026 – Oct 2026",
    type: "Full-Time",
    points: [
      "Contributed to the development, enhancement, and maintenance of cross-platform mobile applications using Flutter and Dart",
      "Engineered and customised ERPNext and Frappe Framework modules to support enterprise business processes",
      "Developed custom DocTypes, Python server scripts, workflows, and webhooks to extend existing ERP functionality",
      "Integrated ERPNext backend services with Flutter mobile applications through REST APIs",
      "Collaborated with technical teams to troubleshoot, optimise, and deliver integrated enterprise software solutions",
    ],
    tags: ["Flutter", "ERPNext", "Frappe", "Dart", "Python", "REST API", "MySQL"],
    color: "#7e5e8f",
  },
  {
    id: 3,
    role: "Backend Developer",
    company: "WNETF (WestNile Education Trust Fund)",
    period: "2025",
    type: "Contract",
    points: [
      "Built 20+ Django REST API endpoints for beneficiary management and reporting",
      "Implemented role-based authentication and authorization",
      "Integrated file upload and document management workflows",
      "Managed 5,000+ beneficiary records with MySQL on cPanel",
    ],
    tags: ["Django", "REST API", "MySQL", "cPanel"],
    color: "#b497bd",
  },
  {
    id: 4,
    role: "Full Stack Developer",
    company: "SACCO Management System",
    period: "2026",
    type: "Freelance",
    points: [
      "Developed a Laravel backend supporting loan management, member registration, savings tracking, and financial reporting",
      "Built a cross-platform Flutter mobile application to provide SACCO members with access to financial services",
      "Integrated mobile application functionality with backend services to support member self-service operations",
      "Designed admin dashboard with role-based access control and reporting",
    ],
    tags: ["Laravel", "Flutter", "MySQL", "REST API"],
    color: "#9b7daa",
  },
  {
    id: 5,
    role: "Founder & Software Engineer",
    company: "Farmer's Companion",
    period: "2026",
    type: "Personal Project",
    points: [
      "Conceptualised an AI-powered agricultural assistance solution to provide smallholder farmers with accessible agricultural information",
      "Explored multilingual support, crop and pest information, and agricultural market price access",
      "Incorporated USSD and voice-based accessibility concepts to extend reach to farmers on basic mobile phones",
      "Developed the concept around addressing agricultural information accessibility challenges in West Nile, Uganda",
    ],
    tags: ["Next.js", "Django", "Flutter", "OpenAI", "USSD", "PostgreSQL"],
    color: "#7e5e8f",
  },
  {
    id: 6,
    role: "UI/UX Designer & Frontend Developer",
    company: "PRESTO",
    period: "2026",
    type: "Contract",
    points: [
      "Designed landing pages, product pages and admin dashboards in Figma",
      "Developed responsive, accessible layouts aligned to brand identity",
      "Delivered customer-facing pages optimized for conversion",
    ],
    tags: ["Figma", "Next.js", "Tailwind CSS"],
    color: "#c4a5d0",
  },
  {
    id: 7,
    role: "Full Stack Developer",
    company: "Barolls Arua Limited",
    period: "2025",
    type: "Freelance",
    points: [
      "Built the company's restaurant website with a React (Bootstrap) frontend and Flask, SQLAlchemy, and MySQL backend",
      "Integrated online food ordering and delivery management functionality",
      "Deployed to production — currently live at barollsltd.com",
    ],
    tags: ["React", "Flask", "SQLAlchemy", "MySQL", "Bootstrap"],
    color: "#b497bd",
  },
  {
    id: 8,
    role: "Web Developer",
    company: "Rasmus Pharmaceuticals",
    period: "2026",
    type: "Collaborative",
    points: [
      "Collaborated with other developers in building and developing the company's online platform",
      "Contributed to a production corporate website serving the pharmaceutical company's digital presence",
    ],
    tags: ["Web", "Collaborative Development"],
    color: "#c4a5d0",
    website: "https://www.rasmuspharmaceuticals.com/",
  },
  {
    id: 9,
    role: "Web Developer",
    company: "Uganda Assessment for Impact Assessment (UAIA)",
    period: "2026",
    type: "Collaborative",
    points: [
      "Contributed to the development of the organisation's online presence and digital platform",
    ],
    tags: ["Web"],
    color: "#9b7daa",
    website: "https://uaia.org.ug/",
  },
];

function Experience() {
  return (
    <section id="experience" className="experience-section">
      <motion.h2
        className="section-title text-center mb-2"
        style={{ color: '#7e5e8f' }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        Experience
      </motion.h2>
      <p className="experience-subtitle text-center">Where I've applied my skills</p>

      <div className="timeline">
        {experiences.map((exp, i) => (
          <motion.div
            key={exp.id}
            className={`timeline-item ${i % 2 === 0 ? 'timeline-left' : 'timeline-right'}`}
            initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
          >
            <div className="timeline-dot" style={{ backgroundColor: exp.color }} />
            <div className="timeline-card" whileHover={{ y: -4 }}>
              <div className="timeline-header">
                <div>
                  <h4 className="timeline-role">{exp.role}</h4>
                  <p className="timeline-company">{exp.company}</p>
                </div>
                <div className="timeline-meta">
                  <span className="timeline-period">{exp.period}</span>
                  <span className={`timeline-type ${exp.current ? 'timeline-type--current' : ''}`}>
                    {exp.current && (
                      <MdFiberManualRecord size={10} style={{ marginRight: '4px', verticalAlign: 'middle', color: '#4caf50' }} />
                    )}
                    {exp.type}
                  </span>
                </div>
              </div>
              <ul className="timeline-points">
                {exp.points.map((pt, pi) => (
                  <li key={pi}>{pt}</li>
                ))}
              </ul>
              <div className="timeline-tags">
                {exp.tags.map((tag) => (
                  <span key={tag} className="timeline-tag">{tag}</span>
                ))}
              </div>
              {exp.website && (
                <a
                  href={exp.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="timeline-website-link"
                  style={{ display: 'inline-block', marginTop: '0.6rem', fontSize: '0.82rem', color: '#7e5e8f', textDecoration: 'underline' }}
                >
                  Visit Website →
                </a>
              )}
            </div>
          </motion.div>
        ))}

        {/* Center line */}
        <div className="timeline-line" />
      </div>
    </section>
  );
}

export default Experience;
