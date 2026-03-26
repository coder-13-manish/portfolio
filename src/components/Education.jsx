import { motion } from "framer-motion";
import { educations } from "../constants";

const Education = () => {
  return (
    <section className="experience" id="education">
      <div className="section-wrapper">
        <motion.p
          className="section-subheading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          ACADEMIC BACKGROUND
        </motion.p>
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Education<span className="gradient-text">.</span>
        </motion.h2>

        <div className="timeline">
          {educations.map((edu, index) => (
            <motion.div
              key={index}
              className="timeline-item"
              initial={{ opacity: 0, rotateX: 45, y: 50 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.15,
                type: "spring",
                stiffness: 100 
              }}
            >
              <div
                className="timeline-dot"
                style={{ background: edu.iconBg }}
              >
                {edu.icon}
              </div>
              <div className="timeline-card">
                <span className="timeline-date">{edu.date}</span>
                <h3>{edu.title}</h3>
                <h4>{edu.company}</h4>
                <p>{edu.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
