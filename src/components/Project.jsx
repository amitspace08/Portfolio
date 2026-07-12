import styles from "../styles/Project.module.css";


import resume from "../assets/images/resume.png";
import disease from "../assets/images/disease.png";
import trustnet from "../assets/images/trustnet.png";
import { FaExternalLinkAlt } from "react-icons/fa";

function Project() {
  return (
    <section id="projects" className={styles.project}>

      <div className={styles.heading}>
        <h2>
          <span>•</span> Projects
        </h2>

        <a href="https://github.com/amitkumar" target="_blank" rel="noopener noreferrer">View All Projects →</a>
      </div>

      <div className={styles.grid}>

        {/* Project 1 */}

        <div className={styles.card}>

          <img src={resume} alt="" />

          <div className={styles.content}>

            <div className={styles.title}>
              <h3>
                <a href="https://github.com/amitkumar" target="_blank" rel="noopener noreferrer">
                  AI Resume Analyzer
                </a>
              </h3>
              <a href="https://github.com/amitkumar" target="_blank" rel="noopener noreferrer">
                <FaExternalLinkAlt />
              </a>
            </div>

            <p>
              AI-powered resume analysis tool that evaluates your
              resume and suggests improvements.
            </p>

            <div className={styles.tech}>
              <span>React</span>
              <span>FastAPI</span>
              <span>TailwindCSS</span>
            </div>

          </div>

        </div>

        {/* Project 2 */}

        <div className={styles.card}>

          <img src={disease} alt="" />

          <div className={styles.content}>

            <div className={styles.title}>
              <h3>
                <a href="https://github.com/amitkumar" target="_blank" rel="noopener noreferrer">
                  Rangat E-Commerce
                </a>
              </h3>
              <a href="https://github.com/amitkumar" target="_blank" rel="noopener noreferrer">
                <FaExternalLinkAlt />
              </a>
            </div>

            <p>
              E-commerce platform for custom and defective
              clothes with modern UI/UX.
            </p>

            <div className={styles.tech}>
              <span>React</span>
              <span>Node.js</span>
              <span>MongoDB</span>
            </div>

          </div>

        </div>

        {/* Project 3 */}

        <div className={styles.card}>

          <img src={trustnet} alt="" />

          <div className={styles.content}>

            <div className={styles.title}>
              <h3>
                <a href="https://github.com/amitkumar" target="_blank" rel="noopener noreferrer">
                  TrustNet
                </a>
              </h3>
              <a href="https://github.com/amitkumar" target="_blank" rel="noopener noreferrer">
                <FaExternalLinkAlt />
              </a>
            </div>

            <p>
              Real-time location sharing and SOS system for
              trusted connections.
            </p>

            <div className={styles.tech}>
              <span>React</span>
              <span>Firebase</span>
              <span>Google Maps</span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Project;