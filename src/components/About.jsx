import styles from "../styles/About.module.css";
import Skills from "./Skills";
import {
  FaUser,
  FaEnvelope,
  FaLocationDot,
  FaGraduationCap,
} from "react-icons/fa6";

function About() {
  return (
    <section id="about" className={styles.about}>

      <div className={styles.left}>
        <h2>
          <span>•</span> About Me
        </h2>
        
        <p className={styles.description}>
          I’m a Full-Stack Developer and Electronics and Communication
          Engineering undergraduate at NIT Delhi. I build end-to-end web
          applications, real-time dashboards, REST APIs, and AI/ML-integrated
          backends. I’ve solved 200+ LeetCode problems and enjoy applying
          software to real-world challenges.
        </p>

        <div className={styles.card}>
          <div className={styles.info}>
            <FaUser className={styles.icon}/>
            <div>
              <h4>Name</h4>
              <p>Amit Kumar</p>
            </div>
          </div>

          <div className={styles.info}>
            <FaEnvelope className={styles.icon}/>
            <div>
              <h4>Email</h4>
              <p>iamak.182007@gmail.com</p>
            </div>
          </div>

          <div className={styles.info}>
            <FaLocationDot className={styles.icon}/>
            <div>
              <h4>Location</h4>
              <p>Delhi, India</p>
            </div>
          </div>

          <div className={styles.info}>
            <FaGraduationCap className={styles.icon}/>
            <div>
              <h4>Education</h4>
              <p>B.Tech in ECE, NIT Delhi</p>
            </div>
          </div>

          <button className={styles.btn}>
            More About Me →
          </button>
        </div>
      </div>

      <div className={styles.right}>
        <Skills />
      </div>

    </section>
  );
}

export default About;
