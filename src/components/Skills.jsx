import styles from "../styles/Skills.module.css";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaFigma,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiMysql,
 
  SiPostman,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

function Skills() {
  return (
    <section id="skills" className={styles.skills}>

      <h2>
        <span>•</span> Skills
      </h2>

      {/* Frontend */}
      <div className={styles.category}>
        <h3>Frontend</h3>

        <div className={styles.grid}>

          <div className={styles.card}>
            <FaHtml5 className={styles.html}/>
            <p>HTML</p>
          </div>

          <div className={styles.card}>
            <FaCss3Alt className={styles.css}/>
            <p>CSS</p>
          </div>

          <div className={styles.card}>
            <FaJs className={styles.js}/>
            <p>JavaScript</p>
          </div>

          <div className={styles.card}>
            <FaReact className={styles.react}/>
            <p>React</p>
          </div>

          <div className={styles.card}>
            <SiTailwindcss className={styles.tailwind}/>
            <p>Tailwind</p>
          </div>

        </div>
      </div>

      {/* Backend */}
      <div className={styles.category}>
        <h3>Backend</h3>

        <div className={styles.grid}>

          <div className={styles.card}>
            <FaNodeJs className={styles.node}/>
            <p>Node.js</p>
          </div>

          <div className={styles.card}>
            <SiExpress className={styles.express}/>
            <p>Express</p>
          </div>

          <div className={styles.card}>
            <SiMongodb className={styles.mongo}/>
            <p>MongoDB</p>
          </div>

          <div className={styles.card}>
            <SiFirebase className={styles.firebase}/>
            <p>Firebase</p>
          </div>

          <div className={styles.card}>
            <SiMysql className={styles.mysql}/>
            <p>MySQL</p>
          </div>

        </div>
      </div>

      {/* Tools */}
      <div className={styles.category}>
        <h3>Tools</h3>

        <div className={styles.grid}>

          <div className={styles.card}>
            <FaGitAlt className={styles.git}/>
            <p>Git</p>
          </div>

          <div className={styles.card}>
            <FaGithub className={styles.github}/>
            <p>GitHub</p>
          </div>

          <div className={styles.card}>
  <VscVscode className={styles.vscode} />
  <p>VS Code</p>
</div>

          <div className={styles.card}>
            <SiPostman className={styles.postman}/>
            <p>Postman</p>
          </div>

          <div className={styles.card}>
            <FaFigma className={styles.figma}/>
            <p>Figma</p>
          </div>

        </div>
      </div>

    </section>
  );
}

export default Skills;