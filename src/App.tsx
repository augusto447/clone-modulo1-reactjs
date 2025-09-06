import { Header } from "./Components/Header";
import { Sidebar } from "./Components/Sidebar";
import { Post } from "./Components/Post";
import avatar from "./assets/avatar.jpg";
import matias from "./assets/matias.jpg";

import type { PostType } from "./Components/Post";

import "./global.css";
import styles from "./App.module.css";

const posts: PostType[] = [
  {
    
    id: 1,
    author: {
      avatarUrl: avatar,
      name: "Augusto Manuel",
      role: "CTO @Augumind",
    },

    content: [
      { type: "paragraph", content: " Fala galeraa 👋                " },
      {
        type: "paragraph",
        content:
          " Acabei de subir mais um projeto no meu portifolio. É um projeto que fiz  no NLW Return, evento da Rocketseat. O nome do projeto é DoctorCare 🚀 ",
      },
      { type: "link", content: "👉 jane.design/doctorcare" },
    ],

    publishedAt: new Date("2025-08-26 20:00:00"),
  },

  {
    id: 2,
    author: {
      avatarUrl: matias,
      name: "Matias Henriques",
      role: "Educator @Augumind ",
    },
    content: [
      { type: "paragraph", content: " Fala galeraa 👋" },
      {
        type: "paragraph",
        content:
          " Acabei de subir mais um projeto no meu portifolio. É um projeto que fiz  no NLW Return, evento da Rocketseat. O nome do projeto é DoctorCare 🚀 ",
      },
      { type: "link", content: "👉 jane.design/doctorcare" },
    ],

    publishedAt: new Date("2025-08-30 20:00:00"),
  },
];

export function App() {
  return (
    <div>
      <Header />
      <div className={styles.wrapper}>
        <Sidebar />

        <main>
          {posts.map((post) => {
            return <Post key={post.id} post={post} />;
          })}
        </main>
      </div>
    </div>
  );
}
