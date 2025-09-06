import styles from "./Sidebar.module.css";

import imgPerfil from "../assets/imgProfile.jpg";
import matias from "../assets/matias.jpg";
import { Avatar } from "./Avatar";
import { Pencil } from "phosphor-react";

export function Sidebar() {
  return (
    <aside className={styles.Sidebar}>
      <img className={styles.cover} src={imgPerfil} alt="" />
      <div className={styles.profile}>
        <Avatar src={matias} />
        <strong>Matias Henriques</strong>
        <span>Software engeneer</span>
      </div>

      <footer>
        <a href="#">
          <Pencil size={20} /> Editar perfil
        </a>
      </footer>
    </aside>
  );
}
