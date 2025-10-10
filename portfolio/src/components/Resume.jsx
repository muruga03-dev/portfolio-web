import React from "react";
import { motion } from "framer-motion";

function Resume() {
  return (
    <motion.div className="resume" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} viewport={{ once: true }}>
      <h2>Resume</h2>
      <a href="/Murugaperumal-R-Resume.pdf" download className="resume-btn">📥 Download Resume</a>
      <br /><br />
      <iframe src="/Murugaperumal-R-Resume.pdf" width="100%" height="600px" title="Resume" style={{ border: "2px solid #00bcd4", borderRadius: "12px" }}></iframe>
    </motion.div>
  );
}

export default Resume;
