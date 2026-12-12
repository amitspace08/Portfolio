import styles from "../styles/Footer.module.css";

import { FaArrowUp } from "react-icons/fa";

function Footer() {
  return (
    <footer className={styles.footer}>

      <div className={styles.logo}>
        AK
      </div>

      <p>
        © {new Date().getFullYear()} Amit Kumar. All rights reserved.
      </p>

      <button
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }
      >
        <FaArrowUp />
      </button>

    </footer>
  );
}

export default Footer;
