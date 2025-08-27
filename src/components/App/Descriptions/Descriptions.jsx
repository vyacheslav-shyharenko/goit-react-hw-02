import styles from "./Descriptions.module.css";

const Descriptions = ({ feedbackCount, text }) => (
  <>
    <div className={styles.container}>
      <div className={styles.flux}>Café </div>
      <div className={styles.neon}>Sip Happens </div>
    </div>

    {feedbackCount >= 1 ? (
      <p>Thank you for leaving your feedback!</p>
    ) : (
      <p className={styles.descriptions__text}>{text}</p>
    )}
  </>
);

export default Descriptions;
