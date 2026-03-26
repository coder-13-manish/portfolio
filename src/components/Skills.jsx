import { motion } from "framer-motion";
import { skills } from "../constants";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.8 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const Skills = () => {
  return (
    <section className="skills-section" id="skills">
      <div className="section-wrapper">
        <motion.p
          className="section-subheading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          WHAT I WORK WITH
        </motion.p>
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Technologies<span className="gradient-text">.</span>
        </motion.h2>

        <motion.div
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {skills.map((skill, index) => {
            const IconComponent = skill.icon;
            return (
            <motion.div
              key={index}
              className="skill-ball"
              variants={itemVariants}
              whileHover={{ scale: 1.15, zIndex: 10 }}
              style={{ 
                "--glow-color": skill.color,
                animationDelay: `${index * 0.1}s`
              }}
            >
              <IconComponent
                className="skill-icon"
                style={{ color: skill.color }}
              />
              <span className="skill-name">{skill.name}</span>
            </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
