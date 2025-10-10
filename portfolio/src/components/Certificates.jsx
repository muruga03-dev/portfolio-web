import React from "react";
import { motion } from "framer-motion";

function Certificates() {
  const certificates = [
    { title: "Full Stack Development", issuer: "Novitec Pvt Ltd", year: "2024" },
    { title: "Data Structures & Algorithms", issuer: "Skill Academy Bootcamp", year: "2024" },
    { title: "AI & Data Science Internship", issuer: "Emglits Technologies", year: "2025" }
  ];

  return (
    <motion.div className="certificates" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} viewport={{ once: true }}>
      <h2>Certificates</h2>
      <div className="cert-grid">
        {certificates.map((cert, index) => (
          <motion.div key={index} className="cert-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.2 }} viewport={{ once: true }}>
            <h3>{cert.title}</h3>
            <p>{cert.issuer} • {cert.year}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default Certificates;
