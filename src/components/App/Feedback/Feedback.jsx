import styles from "./Feedback.module.css";

const Feedback = ({ feedback, total, positive }) => {
  return (
    <ul className={styles.feedback__list}>
      {Object.entries(feedback).map(([type, value]) => (
        <li key={type} className={styles.feedback__item}>
          <p>{type.toUpperCase()}</p>
          <p>{value}</p>
        </li>
      ))}
      <>
        <li className={styles.feedback__item}>
          <p>Total</p>
          <p>{total}</p>
        </li>
        <li className={styles.feedback__item}>
          <p>Positive</p>
          <p
            className={`${
              positive < 45
                ? styles.red
                : positive < 91
                ? styles.yellow
                : styles.green
            }`}
          >
            {positive}%
          </p>
        </li>
      </>
    </ul>
  );
};

export default Feedback;
