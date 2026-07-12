import styles from "../styles/Education.module.css";
import { FaGraduationCap, FaBriefcase, FaLaptopCode } from "react-icons/fa";

function Education() {
  return (
    <section id="experience" className={styles.education}>

      <h2>
        <span>•</span> Education & Experience
      </h2>

      <div className={styles.timeline}>

        {/* Item 1: Research Intern */}
        <div className={styles.item}>
          <div className={styles.icon}>
            <FaBriefcase />
          </div>
          <div className={styles.content}>
            <h4>LUSIP Summer Internship | 2026</h4>
            <h3>Research Intern</h3>
            <p className={styles.institution}>The LNM Institute of Information Technology (LNMIIT), Jaipur</p>
            <ul className={styles.bullets}>
              <li>Worked on a faculty-guided research project.</li>
              <li>Applied technical and problem-solving skills to develop practical solutions.</li>
              <li>Collaborated with mentors and presented project outcomes.</li>
            </ul>
          </div>
        </div>

        {/* Item 2: B.Tech */}
        <div className={styles.item}>
          <div className={styles.icon}>
            <FaGraduationCap />
          </div>
          <div className={styles.content}>
            <h4>2023 - 2027</h4>
            <h3>B.Tech in Electronics & Communication Engineering</h3>
            <p className={styles.institution}>NIT Delhi</p>
          </div>
        </div>

        {/* Item 3: Workshop Participant */}
        <div className={styles.item}>
          <div className={styles.icon}>
            <FaLaptopCode />
          </div>
          <div className={styles.content}>
            <h4>IIT Roorkee | 2026</h4>
            <h3>Workshop Participant</h3>
            <p className={styles.institution}>Indian Institute of Technology (IIT) Roorkee</p>
            <ul className={styles.bullets}>
              <li>Attended a technical workshop with hands-on learning and expert sessions.</li>
              <li>Enhanced practical knowledge, problem-solving, and teamwork skills.</li>
              <li>Successfully completed the workshop and earned a participation certificate.</li>
            </ul>
          </div>
        </div>

        {/* Item 4: 12th */}
        <div className={styles.item}>
          <div className={styles.icon}>
            <FaGraduationCap />
          </div>
          <div className={styles.content}>
            <h4>2021 - 2023</h4>
            <h3>Intermediate (12th)</h3>
            <p className={styles.institution}>CBSE Board</p>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Education;