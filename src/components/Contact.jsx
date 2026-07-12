import { useState } from "react";
import styles from "../styles/Contact.module.css";
import {
  FaPaperPlane,
  FaCheck,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaTrophy,
} from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' or null

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setIsSubmitting(true);
    
    try {
      const formDataToSend = new FormData();
      formDataToSend.append("name", formData.name);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("message", formData.message);

      const response = await fetch("https://formsubmit.co/ajax/c25eac6dcbb3f957d4058bcdd6776985", {
        method: "POST",
        body: formDataToSend,
      });
      
      const result = await response.json();
      if (response.ok && (result.success === "true" || result.success === true)) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitStatus(null), 4000);
      } else {
        alert(result.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("Error sending message. Please check your internet connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.splitWrapper}>
        
        {/* Left Side: Form */}
        <div className={styles.leftSide}>
          <h2>
            <span>•</span> Let's Connect
          </h2>
          <p className={styles.desc}>
            I'm always open to discussing new opportunities. Send me a message and I'll get back to you!
          </p>

          {submitStatus === "success" ? (
            <div className={styles.successMessage}>
              <div className={styles.successIcon}>
                <FaCheck />
              </div>
              <div>
                <h3>Message Sent!</h3>
                <p>Thank you. I'll get back to you shortly.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.inputGroup}>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.inputGroup}>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.inputGroup}>
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send Message"} <FaPaperPlane />
              </button>
            </form>
          )}
        </div>

        {/* Vertical Glowing Divider */}
        <div className={styles.divider}></div>

        {/* Right Side: Social Platforms Links */}
        <div className={styles.rightSide}>
          <div className={styles.contactDetails}>
            <h3>Let's build something together!</h3>
            <p>
              Have a project in mind, want to collaborate, or just want to say hello? 
              Feel free to reach out to me directly or connect through my social channels. 
              I'm always open to discussing new ideas, code, and creative works!
            </p>
          </div>

          <div className={styles.socialSection}>
            <p className={styles.socialText}>Or Connect via Socials</p>
            <div className={styles.socialLinks}>
              <a
                href="https://www.linkedin.com/in/amit-kumar-174411325/"
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.socialLink} ${styles.linkedin}`}
              >
                <FaLinkedin /> LinkedIn
              </a>
              <a
                href="https://github.com/amitspace08"
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.socialLink} ${styles.githubLink}`}
              >
                <FaGithub /> GitHub
              </a>
              <a
                href="https://www.instagram.com/amit.k_08"
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.socialLink} ${styles.instagram}`}
              >
                <FaInstagram /> Instagram
              </a>
              <a
                href="https://unstop.com/u/amitkum33561"
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.socialLink} ${styles.unstop}`}
              >
                <FaTrophy /> Unstop
              </a>
            </div>
          </div>
        </div>

      </div>

      <FaPaperPlane className={styles.plane}/>
    </section>
  );
}

export default Contact;