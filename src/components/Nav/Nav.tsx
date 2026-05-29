import Link from "next/link";
import { FaHome, FaTools } from "react-icons/fa";
import { GiSkills } from "react-icons/gi";
import { IoMdContact } from "react-icons/io";

import styles from "./styles.module.css";

export function Navigation() {
  return (
    <nav className={styles.navigationContainer}>
      <div className={styles.containerList}>
        <ul className={styles.listLinks}>
          <li className={styles.link}>
            <Link href="/#description">
              <FaHome size={30} color={"#0a8465"} />
              <span>Sobre</span>
            </Link>
          </li>
          <li className={styles.link}>
            <Link href="/#projects">
              <FaTools size={30} color={"#0a8465"} />
              <span>Projetos</span>
            </Link>
          </li>
          <li className={styles.link}>
            <Link href="/#skills">
              <GiSkills size={30} color={"#0a8465"} />
              <span>Habilidades</span>
            </Link>
          </li>
          <li className={styles.link}>
            <Link href="/#contact">
              <IoMdContact size={30} color={"#0a8465"} />
              <span>Contatos</span>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
