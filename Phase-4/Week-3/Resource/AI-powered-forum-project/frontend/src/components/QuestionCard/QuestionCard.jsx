import { Link } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import { timeAgo } from '../../lib/utils';
import ui from '../../styles/ui.module.css';
import styles from './QuestionCard.module.css';

/** One question in a list. `score` (0-1) is shown for semantic/similar results. */
export default function QuestionCard({ question }) {
  const { questionHash, title, content, createdAt, author, answerCount, score } = question;
  const snippet = content.length > 180 ? `${content.slice(0, 180)}…` : content;

  return (
    <Link to={`/question/${questionHash}`} className={styles.card}>
      <div className={ui.spread}>
        <h3 className={styles.title}>{title}</h3>
        {typeof score === 'number' && (
          <span className={ui.pill}>{Math.round(score * 100)}% match</span>
        )}
      </div>
      <p className={styles.snippet}>{snippet}</p>
      <div className={styles.meta}>
        <span>
          {author?.firstName} {author?.lastName}
        </span>
        <span>{timeAgo(createdAt)}</span>
        <span className={styles.answers}>
          <MessageSquare size={14} aria-hidden /> {answerCount ?? 0}
        </span>
      </div>
    </Link>
  );
}
