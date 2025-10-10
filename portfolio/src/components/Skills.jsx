import React from "react";
import { motion } from "framer-motion";

function Skills() {
  const skills = ["React", "Node.js", "FastAPI", "Python", "MongoDB", "MySQL", "JavaScript", "Machine Learning", "NLP", "Git/GitHub"];

  return (
    <motion.div className="skills" initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
      <h2>Skills</h2>
      <ul className="skills-list">
        {skills.map((skill, index) => (
          <motion.li key={index} whileHover={{ scale: 1.1 }}>{skill}</motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

export default Skills;
