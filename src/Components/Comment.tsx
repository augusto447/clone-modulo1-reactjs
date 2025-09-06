import styles from "./Comment.module.css";
import avatar from "../assets/avatar.jpg";
import { Avatar } from "./Avatar";
import { ThumbsUp, Trash } from "phosphor-react";
import { useState } from "react";

interface CommentProps {
  content: string;
  onDeleteComment: (comment: string) => void;
}

export function Comment({ content, onDeleteComment }: CommentProps) {
  const [likeCount, SetlikeCount] = useState(0);

  function handleDeleteComment() {
    onDeleteComment(content);
  }

  function handleLikeCount() {
    SetlikeCount((mesmo) => {
      return mesmo + 1;
    });
  }

  return (
    <div className={styles.comment}>
      <Avatar hasBorder={false} src={avatar} />
      <div className={styles.commentBox}>
        <div className={styles.commentContent}>
          <header>
            <div className={styles.authorAndTime}>
              <strong>Augusto Manuel</strong>
              <time
                title="22 de agosto as 15:13"
                dateTime="2025-08-22 15:09:30"
              >
                Cerca de 1h atrás{" "}
              </time>
            </div>
            <button onClick={handleDeleteComment}>
              <Trash size={24} />
            </button>
          </header>
          <p>{content}</p>
          <div>
            <footer>
              <button onClick={handleLikeCount}>
                <ThumbsUp size={20} />
                Aplaudir
                <span>{likeCount}</span>
              </button>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}
