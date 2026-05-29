import Link from "next/link";
import styles from "./styles.module.css";

export function Header() {
  return (
    <header className={`${styles.header}`}>
      <div className="container">
        <nav>
          <ul>
            <li>
              <Link href="/#contact">Sobre Mim</Link>
            </li>
            <li>
              <Link href="/#contact">Habilidades</Link>
            </li>
            <li>
              <Link href="/#contact">Projetos</Link>
            </li>
            <li>
              <Link href="/#contact">Fale comigo</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
