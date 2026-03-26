import { motion } from "framer-motion";
import { projects } from "../constants";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <div className="section-wrapper">
        <motion.p
          className="section-subheading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          MY WORK
        </motion.p>
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Projects<span className="gradient-text">.</span>
        </motion.h2>

        <motion.p
          style={{
            color: "var(--text-secondary)",
            maxWidth: "600px",
            lineHeight: 1.8,
            fontSize: "16px",
            marginBottom: "16px",
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Following projects showcase my skills and experience through
          real-world examples. Each project is briefly described with links to
          code repositories and live demos.
        </motion.p>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card"
              variants={cardVariants}
            >
              <div className="project-inner">
                <div className="project-image-wrapper">
                  <img src={project.image} alt={project.name} loading="lazy" />
                  <div className="project-overlay">
                    <a
                      href={project.source_code_link}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link-btn"
                      aria-label="GitHub"
                    >
                      <FaGithub />
                    </a>
                    <a
                      href={project.live_link}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link-btn"
                      aria-label="Live demo"
                    >
                      <FaExternalLinkAlt />
                    </a>
                  </div>
                </div>
                <div className="project-info">
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="project-tag"
                        style={{ color: tag.color }}
                      >
                        #{tag.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
