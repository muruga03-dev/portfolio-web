import React from "react";
import { motion } from "framer-motion";

function About() {
  return (
    <motion.div 
      className="about"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="about-container">
        <motion.img 
          src="/profile.jpg" 
          alt="Murugaperumal" 
          className="profile-pic"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
        />
        <div className="about-text">
          <h2>About Me</h2>
          <p>
            I’m <b>Murugaperumal</b>, a passionate <b>Computer Science Engineering</b> student (B.E, Syed Ammal Engineering College, CGPA 7.98) with strong skills in <b>Web Development</b>, <b>AI/ML</b>, and <b>Full-Stack Development</b>.  
            I love building real-world applications using <b>React, Node.js, FastAPI, MongoDB, and Python</b>.  
            Always eager to learn, solve problems, and create impactful tech solutions.
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default About;
