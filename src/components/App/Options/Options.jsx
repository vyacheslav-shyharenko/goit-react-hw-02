import styles from "./Options.module.css";

const Options = ({ options, onClick, feedbackCount }) => (
  <ul className={styles.options__list}>
    {options.map(({ id, name }) => (
      <li key={id} className={styles.option__item}>
        <button
          className={name ? styles[name.toLowerCase()] : styles.options__button}
          type="button"
          onClick={() => onClick(name.toLowerCase())}
        >
          {name}
        </button>
      </li>
    ))}

    {feedbackCount >= 1 && (
      <button
        type="button"
        className={styles.options__button}
        onClick={() => onClick("Reset")}
      >
        Reset
      </button>
    )}
  </ul>
);

export default Options;
