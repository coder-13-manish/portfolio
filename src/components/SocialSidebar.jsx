import { socialLinks } from "../constants";
import { FaGithub, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const SocialSidebar = () => {
  return (
    <div className="social-sidebar">
      <a
        href={socialLinks.github}
        target="_blank"
        rel="noreferrer"
        className="social-icon"
        aria-label="GitHub"
      >
        <FaGithub />
      </a>
      <a
        href={socialLinks.linkedin}
        target="_blank"
        rel="noreferrer"
        className="social-icon"
        aria-label="LinkedIn"
      >
        <FaLinkedinIn />
      </a>
      <a
        href={socialLinks.instagram}
        target="_blank"
        rel="noreferrer"
        className="social-icon"
        aria-label="Instagram"
      >
        <FaInstagram />
      </a>
    </div>
  );
};

export default SocialSidebar;
