import styles from "../styles/Skills.module.css";

const skillGroups = [
  {
    title: "Programming",
    skills: ["C", "C++", "Python", "JavaScript", "HTML", "CSS", "SQL"],
  },
  {
    title: "Frontend",
    skills: ["React.js", "Responsive UI", "REST integration"],
  },
  {
    title: "Backend & Databases",
    skills: ["Node.js", "Express.js", "FastAPI", "REST APIs", "MongoDB", "SQL"],
  },
  {
    title: "AI / Machine Learning",
    skills: ["PyTorch", "Scikit-learn", "XGBoost", "NLP", "Neural Networks", "Pandas"],
  },
  {
    title: "Tools & Core Concepts",
    skills: ["Git", "Docker", "AWS", "Postman", "Jest", "JWT", "DSA", "OOP", "DBMS"],
  },
];

function Skills() {
  return (
    <section id="skills" className={styles.skills}>
      <h2><span>•</span> Skills</h2>
      {skillGroups.map(({ title, skills }) => (
        <div className={styles.category} key={title}>
          <h3>{title}</h3>
          <div className={styles.grid}>
            {skills.map((skill) => (
              <div className={styles.card} key={skill}>
                <p>{skill}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export default Skills;
