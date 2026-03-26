import { motion } from "framer-motion";
import { trainings } from "../constants";

const Training = () => {
  return (
    <section className="experience" id="training">
      <div className="section-wrapper">
        <motion.p
          className="section-subheading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          UPSKILLING & LEARNING
        </motion.p>
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Training<span className="gradient-text">.</span>
        </motion.h2>

        <div className="timeline">
          {trainings.map((train, index) => (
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
                style={{ background: train.iconBg }}
              >
                {train.icon}
              </div>
              <div className="timeline-card">
                <span className="timeline-date">{train.date}</span>
                <h3>{train.title}</h3>
                <h4>{train.company}</h4>
                <p>{train.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Training;
