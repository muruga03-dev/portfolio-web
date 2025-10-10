import React from "react";
import { motion } from "framer-motion";

function Contact() {
  return (
    <motion.div className="contact" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} viewport={{ once: true }}>
      <h2>Contact</h2>
      <ul>
        <li>Email: <a href="mailto:murugaperumal715@gmail.com">murugaperumal715@gmail.com</a></li>
        <li>Phone: <a href="tel:+917708431922">+91 7708431922</a></li>
        <li>LinkedIn: <a href="https://www.linkedin.com/in/muruga03" target="_blank">linkedin.com/in/muruga03</a></li>
        <li>GitHub: <a href="https://github.com/muruga03-dev" target="_blank">github.com/muruga03-dev</a></li>
      </ul>
    </motion.div>
  );
}

export default Contact;
