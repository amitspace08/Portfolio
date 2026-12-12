import styles from "../styles/Project.module.css";
import trustnet from "../assets/images/trustnet.png";
import disease from "../assets/images/disease.png";
import { FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    name: "TrustNet",
    href: "https://github.com/amitspace08/Trust_net",
    image: trustnet,
    description:
      "AI-powered emergency response platform for real-time incident reporting, threat detection, and automated responder dispatch.",
    technologies: ["React.js", "JavaScript", "AI/ML", "REST APIs"],
  },
  {
    name: "MediPredict AI",
    href: "https://github.com/amitspace08/MediPredict-AI",
    image: disease,
    description:
      "Healthcare decision-support system predicting Diabetes, Heart, Liver, and Kidney disease risk, with explainable results.",
    technologies: ["React.js", "FastAPI", "Scikit-learn", "XGBoost", "SHAP"],
  },
  {
    name: "Local_LLM",
    href: "https://github.com/amitspace08/Local_LLM",
    description:
      "A local large language model project. Explore the code and implementation on GitHub.",
    technologies: ["Local LLM", "AI"],
  },
  {
    name: "SentinelAI",
    href: "https://github.com/amitspace08/SentinelAI",
    description:
      "An AI project built to make intelligent tools more useful. Visit GitHub to learn more and explore the source.",
    technologies: ["Artificial Intelligence", "AI"],
  },
];

function Project() {
  return (
    <section id="projects" className={styles.project}>
      <div className={styles.heading}>
        <h2><span>•</span> Projects</h2>
        <a href="https://github.com/amitspace08" target="_blank" rel="noopener noreferrer">
          View All Projects →
        </a>
      </div>
      <div className={styles.grid}>
        {projects.map((project) => (
          <article className={styles.card} key={project.name}>
            {project.image && <img src={project.image} alt={`${project.name} preview`} />}
            <div className={styles.content}>
              <div className={styles.title}>
                <h3>
                  <a href={project.href} target="_blank" rel="noopener noreferrer">
                    {project.name}
                  </a>
                </h3>
                <a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.name} on GitHub`}>
                  <FaExternalLinkAlt />
                </a>
              </div>
              <p>{project.description}</p>
              <div className={styles.tech}>
                {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Project;
