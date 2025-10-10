import React from "react";
import { motion } from "framer-motion";

function Experience() {
  const experiences = [
    {
      role: "AI & Data Science Intern",
      company: "Emglits Technologies",
      duration: "2025 • Coimbatore",
      details: [
        "Worked on AI/ML projects with Python, NLP & data preprocessing",
        "Built models for skill analysis & prediction"
      ]
    },
    {
      role: "Full Stack Development Trainee",
      company: "Novitec Private Limited",
      duration: "Dec 2023 – Jan 2024",
      details: [
        "Training in React, Node.js, Express, MongoDB",
        "Developed real-world full-stack projects"
      ]
    }
  ];

  return (
    <motion.div className="experience" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} viewport={{ once: true }}>
      <h2>Experience</h2>
      {experiences.map((exp, index) => (
        <div key={index} className="exp-card">
          <h3>{exp.role} - {exp.company}</h3>
          <p><i>{exp.duration}</i></p>
          <ul>{exp.details.map((d, i) => <li key={i}>{d}</li>)}</ul>
        </div>
      ))}
    </motion.div>
  );
}

export default Experience;
