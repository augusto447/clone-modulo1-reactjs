import styles from "./Header.module.css";
import igniteLogo from "../assets/IgniteLogo.svg";

export function Header() {
  return (
    <header className={styles.header}>
      <img className={styles.igniteLogo} src={igniteLogo} alt="" />
      <strong>Ignite Feed</strong>
    </header>
  );
}
