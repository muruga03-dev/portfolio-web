import React from "react";
import { motion } from "framer-motion";

function Projects() {
  const projectList = [
    { title: "SkillGraph AI", desc: "AI-Powered Career & Skill Guidance Platform.", link: "https://github.com/muruga03-dev/SkillGraph-AI" },
    { title: "Portfolio Website", desc: "Responsive portfolio with modern UI & animations.", link: "https://github.com/muruga03-dev/Portfolio-Website" },
    { title: "Todo List Web App", desc: "Task manager with local storage.", link: "https://github.com/muruga03-dev/Todo-App" }
  ];

  return (
    <motion.div className="projects" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} viewport={{ once: true }}>
      <h2>Projects</h2>
      <div className="project-grid">
        {projectList.map((proj, index) => (
          <motion.a
            href={proj.link}
            target="_blank"
            rel="noopener noreferrer"
            key={index}
            className="project-card"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <h3>{proj.title}</h3>
            <p>{proj.desc}</p>
          </motion.a>
        ))}
      </div>
    </motion.div>
  );
}

export default Projects;
