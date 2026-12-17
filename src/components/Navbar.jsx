import { NavLink } from "react-router";
import styles from "./Navbar.module.css";
import { profile } from "../data/profile.js";

// NavLink passes { isActive } to className, so we can combine
// the module's hashed class names ourselves.
function linkClass({ isActive }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

export default function Navbar() {
  return (
    <header className={styles.nav}>
      <span className={styles.brand}>{profile.name}</span>
      <nav>
        <ul className={styles.links}>
          <li>
            <NavLink to="/" end className={linkClass}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={linkClass}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/skills" className={linkClass}>
              Skills
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
