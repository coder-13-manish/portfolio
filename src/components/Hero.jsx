import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const typingTexts = [
  "Full-Stack Developer.",
  "React Enthusiast.",
  "Problem Solver.",
  "Open Source Contributor.",
];

const shapes = [
  { className: "shape-circle", size: 60, top: "10%", left: "5%", duration: "8s", delay: "0s", floatDist: "-30px", rotateStart: "0deg", rotateEnd: "180deg" },
  { className: "shape-square", size: 40, top: "20%", left: "80%", duration: "10s", delay: "1s", floatDist: "25px", rotateStart: "45deg", rotateEnd: "225deg" },
  { className: "shape-circle", size: 30, top: "60%", left: "10%", duration: "7s", delay: "0.5s", floatDist: "-20px", rotateStart: "0deg", rotateEnd: "360deg" },
  { className: "shape-square", size: 50, top: "70%", left: "85%", duration: "9s", delay: "2s", floatDist: "35px", rotateStart: "45deg", rotateEnd: "135deg" },
  { className: "shape-circle", size: 20, top: "40%", left: "50%", duration: "6s", delay: "1.5s", floatDist: "-15px", rotateStart: "0deg", rotateEnd: "90deg" },
  { className: "shape-square", size: 35, top: "85%", left: "30%", duration: "11s", delay: "0.8s", floatDist: "20px", rotateStart: "45deg", rotateEnd: "315deg" },
  { className: "shape-circle", size: 25, top: "15%", left: "60%", duration: "8s", delay: "2.5s", floatDist: "-25px", rotateStart: "0deg", rotateEnd: "270deg" },
];

const Hero = () => {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    const currentText = typingTexts[textIndex];
    let timeout;

    if (!isDeleting && charIndex < currentText.length) {
      timeout = setTimeout(() => {
        setDisplayText(currentText.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }, 80);
    } else if (!isDeleting && charIndex === currentText.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setDisplayText(currentText.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      }, 40);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setTextIndex((prev) => (prev + 1) % typingTexts.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex]);

  return (
    <section className="hero" id="hero">
      <div className="hero-shapes">
        {shapes.map((shape, i) => (
          <div
            key={i}
            className={`shape ${shape.className}`}
            style={{
              width: shape.size,
              height: shape.size,
              top: shape.top,
              left: shape.left,
              "--duration": shape.duration,
              "--delay": shape.delay,
              "--float-distance": shape.floatDist,
              "--rotate-start": shape.rotateStart,
              "--rotate-end": shape.rotateEnd,
            }}
          />
        ))}
      </div>

      <div className="hero-content">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="hero-greeting">Hi, I'm</h1>
          <h2 className="hero-name">Manish Kumar.</h2>
          <p className="hero-subtitle">
            <span className="hero-typing">
              {displayText}
              <span className="cursor">|</span>
            </span>
          </p>
          <div className="hero-cta">
            <a href="#projects">
              <button className="btn-primary" id="hero-cta-projects">
                View My Work
              </button>
            </a>
            <a href="#contact">
              <button className="btn-outline" id="hero-cta-contact">
                Get In Touch
              </button>
            </a>
            <button
              className="btn-outline"
              id="hero-cta-resume"
              onClick={() => window.open('https://drive.google.com/file/d/1ME44YNxMHkbLrybshVIBriDwfaD7Rv1_/view?usp=sharing', '_blank')}
            >
              View Resume
            </button>
          </div>
        </motion.div>

        <motion.div
          className="hero-image"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        >
          <img
            src="/profile-picture.jpg"
            alt="Manish Kumar"
          />
        </motion.div>
      </div>

      <div className="hero-scroll-indicator">
        <div className="scroll-mouse" />
      </div>
    </section>
  );
};

export default Hero;
