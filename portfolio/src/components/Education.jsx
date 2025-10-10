import React from "react";
import { motion } from "framer-motion";

function Education() {
  const educationList = [
    {
      degree: "B.E in Computer Science Engineering",
      school: "Syed Ammal Engineering College",
      year: "2022 – 2026",
      details: ["CGPA: 7.98", "Active in coding competitions & workshops"]
    },
    {
      degree: "HSC",
      school: "Government Higher Secondary School",
      year: "2019 – 2021",
      details: ["Percentage: 80%"]
    },
    {
      degree: "SSLC",
      school: "Government High School",
      year: "2017 – 2019",
      details: ["Percentage: 75%"]
    }
  ];

  return (
    <motion.div className="education" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} viewport={{ once: true }}>
      <h2>Education</h2>
      <div className="edu-grid">
        {educationList.map((edu, index) => (
          <motion.div key={index} className="edu-card" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.2 }} viewport={{ once: true }}>
            <h3>{edu.degree}</h3>
            <p><b>{edu.school}</b> • {edu.year}</p>
            <ul>{edu.details.map((d, i) => <li key={i}>{d}</li>)}</ul>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default Education;
