import { motion } from "framer-motion";
import { certificates } from "../constants";

const Certificates = () => {
  return (
    <section className="experience" id="certificates">
      <div className="section-wrapper">
        <motion.p
          className="section-subheading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          ACHIEVEMENTS & CREDENTIALS
        </motion.p>
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Certificates<span className="gradient-text">.</span>
        </motion.h2>

        <div className="projects-grid">
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              className="project-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => cert.link && window.open(cert.link, "_blank")}
              style={{ cursor: cert.link ? "pointer" : "default" }}
            >
              <div className="project-info" style={{ padding: "24px", minHeight: "auto" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--accent-green)", marginBottom: "8px", display: "block" }}>
                  {cert.date}
                </span>
                <h3 style={{ fontSize: "18px", lineHeight: "1.4", marginBottom: "12px" }}>
                  {cert.title}
                </h3>
                <p style={{ color: "var(--text-muted)", fontSize: "14px", margin: 0 }}>
                  Issued by: <span style={{ color: "var(--text-primary)" }}>{cert.issuer}</span>
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
