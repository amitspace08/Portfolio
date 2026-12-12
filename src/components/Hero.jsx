import styles from "../styles/Hero.module.css";

import profile from "../assets/images/amit.png";

import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";

function Hero() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className={styles.hero}>

      {/* Left Side */}
      <div className={styles.left}>

        <p className={styles.intro}>Hi, I'm</p>

        <h1>
          <span>Amit</span> Kumar
        </h1>

        <h2>Full-Stack Developer · AI/ML Engineer</h2>

        <p className={styles.desc}>
          Electronics and Communication Engineering undergraduate at NIT Delhi,
          building full-stack applications and AI/ML-powered solutions with
          React, Node.js, FastAPI, and MongoDB.
        </p>

        <div className={styles.buttons}>
          <button 
            className={styles.primary}
            onClick={() => scrollToSection("projects")}
          >
            View My Work
          </button>

          <button 
            className={styles.secondary}
            onClick={() => scrollToSection("contact")}
          >
            Contact Me
          </button>
        </div>

        <div className={styles.social}>
          <a href="https://github.com/amitspace08" target="_blank" rel="noopener noreferrer" title="GitHub">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/amit-kumar-174411325/" target="_blank" rel="noopener noreferrer" title="LinkedIn">
            <FaLinkedin />
          </a>
          <a href="https://www.instagram.com/amit.k_08" target="_blank" rel="noopener noreferrer" title="Instagram">
            <FaInstagram />
          </a>
        </div>

      </div>

      {/* Right Side */}

      <div className={styles.right}>

        <div className={styles.circle}></div>

        <div className={styles.imageContainer}>
        <img src={profile} alt="Profile" />
    </div>

      </div>

    </section>
  );
}

export default Hero;
