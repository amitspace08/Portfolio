import styles from "../styles/Edu_Par.module.css";
import Education from './Education';

import Contact from "./Contact";

function Edu_Par() {
  return (
    <section className={styles.wrapper}>
      <Education />
      <Contact />
    </section>
  );
}

export default Edu_Par;