import styles from "../styles/Education.module.css";
import { FaGraduationCap, FaBriefcase, FaLaptopCode } from "react-icons/fa";

function Education() {
  return (
    <section id="experience" className={styles.education}>
      <h2><span>•</span> Education & Experience</h2>
      <div className={styles.timeline}>
        <div className={styles.item}>
          <div className={styles.icon}><FaBriefcase /></div>
          <div className={styles.content}>
            <h4>Jun 2026 – Present</h4>
            <h3>Research & Development Intern</h3>
            <p className={styles.institution}>LNM Institute of Information Technology (LNMIIT), Jaipur</p>
            <ul className={styles.bullets}>
              <li>Developed TrustNet, an AI-enabled emergency response platform with real-time threat detection.</li>
              <li>Built intelligent threat-detection and automated emergency-routing workflows, reducing simulated dispatch latency by 25%.</li>
              <li>Collaborated with a cross-functional research team to improve reliability, responsiveness, and scalability using Agile practices.</li>
            </ul>
          </div>
        </div>
        <div className={styles.item}>
          <div className={styles.icon}><FaLaptopCode /></div>
          <div className={styles.content}>
            <h4>Jul 2026</h4>
            <h3>Technical Workshop Participant – AI/ML & Software Development</h3>
            <p className={styles.institution}>Led by an IIT Roorkee Professor</p>
            <ul className={styles.bullets}>
              <li>Built AI/ML projects including a Heart Disease Prediction system.</li>
              <li>Practiced data preprocessing, model development, evaluation, and end-to-end software development.</li>
            </ul>
          </div>
        </div>
        <div className={styles.item}>
          <div className={styles.icon}><FaGraduationCap /></div>
          <div className={styles.content}>
            <h4>Aug 2024 – May 2028</h4>
            <h3>Bachelor of Technology, Electronics & Communication Engineering</h3>
            <p className={styles.institution}>National Institute of Technology (NIT) Delhi</p>
          </div>
        </div>
        <div className={styles.item}>
          <div className={styles.icon}><FaLaptopCode /></div>
          <div className={styles.content}>
            <h4>Achievements</h4>
            <h3>Certifications & Activities</h3>
            <ul className={styles.bullets}>
              <li>Advanced Diploma in Computer Applications (ADCA), June 2022 – May 2023.</li>
              <li>Solved 200+ LeetCode problems, with a focus on Data Structures and Algorithms.</li>
              <li>Two-time runner-up at the NIT Delhi ZEAL Cricket Tournament; represented NIT Delhi in inter-college competitions.</li>
              <li>Active participant in hackathons and collaborative software projects.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
