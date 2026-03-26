import { useState } from "react";
import { motion } from "framer-motion";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData();
    formData.append("access_key", "31a6fc6e-c7fa-4661-af79-ac811ed49a14");
    formData.append("subject", "New Contact Message from Portfolio");
    formData.append("from_name", form.name);
    formData.append("name", form.name);
    formData.append("email", form.email);
    formData.append("message", form.message);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        console.error("Web3Forms Error:", data);
        setStatus("error");
      }
    } catch (err) {
      console.error("Fetch Error:", err);
      setStatus("error");
    }

    setTimeout(() => setStatus("idle"), 5000);
  };

  return (
    <section className="contact" id="contact">
      <div className="section-wrapper">
        <motion.p
          className="section-subheading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          GET IN TOUCH
        </motion.p>
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Contact<span className="gradient-text">.</span>
        </motion.h2>

        <div className="contact-content">
          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="form-group">
              <label htmlFor="contact-name">Your Name</label>
              <input
                type="text"
                id="contact-name"
                name="name"
                placeholder="What's your name?"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="contact-email">Your Email</label>
              <input
                type="email"
                id="contact-email"
                name="email"
                placeholder="What's your email?"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="What do you want to say?"
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>
            <button 
              type="submit" 
              className="btn-primary" 
              id="contact-submit"
              disabled={status === "loading"}
              style={{ cursor: status === "loading" ? "wait" : "pointer", opacity: status === "loading" ? 0.7 : 1 }}
            >
              {status === "loading" ? "Sending..." : "Send Message"}
            </button>
            
            {status === "success" && (
              <p style={{ color: "var(--accent-green)", fontSize: "14px", marginTop: "16px", textAlign: "center" }}>
                ✓ Message sent successfully! Check your email.
              </p>
            )}
            {status === "error" && (
              <p style={{ color: "#FF5F57", fontSize: "14px", marginTop: "16px", textAlign: "center" }}>
                ✕ Something failed. Please try again.
              </p>
            )}
          </motion.form>

          <motion.div
            className="contact-info-panel"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="contact-info-bar">
              <div className="dot" />
              <div className="dot" />
              <div className="dot" />
              <span className="filename">contact.config.json</span>
            </div>
            <div className="contact-info-body">
              <div className="info-line">
                <span className="info-brace">{`{`}</span>
              </div>
              <div className="info-line">
                &nbsp;&nbsp;<span className="info-key">"email"</span><span className="info-colon">:</span>
                <span className="info-value">
                  "<a href="mailto:manishrajput9211a.m@gmail.com">manishrajput9211a.m@gmail.com</a>"
                </span>,
              </div>
              <div className="info-line">
                &nbsp;&nbsp;<span className="info-key">"mobile"</span><span className="info-colon">:</span>
                <span className="info-value">
                  "<a href="tel:+917667088102">+91 7667088102</a>"
                </span>
              </div>
              <div className="info-line">
                <span className="info-brace">{`}`}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
