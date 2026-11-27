import React from "react";
import { motion } from "framer-motion";
import {
  MdOutlineWeb,
  MdOutlineSettingsEthernet,
  MdOutlinePhoneAndroid,
  MdOutlineBusinessCenter,
  MdOutlineDesignServices,
} from "react-icons/md";
import AboutImage from "../Assets/new_about.png";

const services = [
  {
    icon: MdOutlinePhoneAndroid,
    title: "Mobile Development",
    desc: "Cross-platform mobile application development and maintenance using Flutter and Dart for Android and iOS.",
  },
  {
    icon: MdOutlineBusinessCenter,
    title: "ERPNext & Frappe Systems",
    desc: "Custom Frappe apps, DocTypes, Python server scripts, workflows, module customisation, and REST API integrations.",
  },
  {
    icon: MdOutlineWeb,
    title: "Web Development",
    desc: "Modern websites and web applications using React, Next.js, TypeScript, and Tailwind CSS.",
  },
  {
    icon: MdOutlineSettingsEthernet,
    title: "Backend Development",
    desc: "REST APIs, authentication, role-based access control, databases, and business logic using Laravel and Django.",
  },
  {
    icon: MdOutlineDesignServices,
    title: "UI/UX Design",
    desc: "Responsive, accessible interface design using Figma, Tailwind CSS, and Bootstrap — from wireframes to production.",
  },
];

function About() {
  return (
    <section id="about" className="about-section">
      {/* Top inverted wave divider */}
      <motion.div
        className="about-divider"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <svg
          viewBox="0 0 1440 150"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          className="wave-svg"
          style={{ transform: "rotate(180deg)" }}
        >
          <path
            fill="#b497bd"
            fillOpacity="0.8"
            d="M0,64L48,85.3C96,107,192,149,288,138.7C384,128,480,64,576,53.3C672,43,768,85,864,117.3C960,149,1056,171,1152,165.3C1248,160,1344,128,1392,112L1440,96L1440,150L1392,150C1344,150,1248,150,1152,150C1056,150,960,150,864,150C768,150,672,150,576,150C480,150,384,150,288,150C192,150,96,150,48,150L0,150Z"
          />
        </svg>
      </motion.div>

      {/* About content */}
      <div className="container about-container">
        <motion.div
          className="about-text"
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">About Me</h2>
          <p>
            I'm a Full-Stack Software Engineer and Mobile Developer based in
            Kampala, Uganda, with hands-on experience building modern web
            applications, cross-platform mobile apps, and enterprise ERP
            management platforms.
          </p>
          <p>
            I recently worked at <strong>TECHWISE SOLUTIONS</strong> (Aug – Oct
            2026) as a Junior Flutter Developer and ERPNext Engineer, building
            and maintaining mobile applications and customising enterprise
            platforms with <strong>ERPNext & Frappe</strong>, alongside{" "}
            <strong>Laravel, Django, React, and Next.js</strong>.
          </p>
          <p>
            My focus is on delivering practical, well-engineered solutions —
            from enterprise-grade ERP workflows and REST API backends to
            responsive frontends and Flutter mobile apps that work in the real
            world.
          </p>

          <div className="about-stats">
            <div className="stat-item">
              <span className="stat-number">10+</span>
              <span className="stat-label">Projects Built</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">6+</span>
              <span className="stat-label">Technologies</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">5+</span>
              <span className="stat-label">Real Clients</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="about-image-wrapper"
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <img src={AboutImage} alt="Favour Gilian" className="about-image" />
        </motion.div>
      </div>

      {/* What I Do section */}
      <div className="services-section container">
        <motion.h3
          className="services-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          What I Do
        </motion.h3>
        <div className="services-grid">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              className="service-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{
                y: -6,
                boxShadow: "0 12px 30px rgba(180,151,189,0.3)",
              }}
            >
              <div className="service-icon">
                <s.icon size={28} color="#b497bd" />
              </div>
              <h4 className="service-title">{s.title}</h4>
              <p className="service-desc">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
