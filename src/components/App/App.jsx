import { useEffect, useState } from "react";
import styles from "./App.module.css";
import Descriptions from "./Descriptions/Descriptions";
import Feedback from "./Feedback/Feedback";
import Options from "./Options/Options";
import Notification from "./Notification/Notification";

function App() {
  const KEY = "saved-feedback";
  const [feedback, setFeedback] = useState(() => {
    const savedFeedback = window.localStorage.getItem(KEY);
    const parsedFeedback = JSON.parse(savedFeedback);

    if (parsedFeedback !== null) {
      return parsedFeedback;
    }

    return {
      good: 0,
      neutral: 0,
      bad: 0,
    };
  });

  const options = [
    { id: 1, name: "Good" },
    { id: 2, name: "Neutral" },
    { id: 3, name: "Bad" },
  ];

  const totalFeedback = feedback.good + feedback.neutral + feedback.bad;

  const positiveFeedback = totalFeedback
    ? Math.round((feedback.good / totalFeedback) * 100)
    : 0;

  const updateFeedback = (feedbackType) => {
    if (feedbackType === "Reset") {
      setFeedback({ good: 0, neutral: 0, bad: 0 });
      return;
    }
    setFeedback((prev) => {
      return {
        ...prev,
        [feedbackType]: prev[feedbackType] + 1,
      };
    });
  };

  useEffect(() => {
    window.localStorage.setItem(KEY, JSON.stringify(feedback));
  }, [feedback]);

  return (
    <div className={styles.main}>
      <Descriptions
        feedbackCount={totalFeedback}
        title="Sip Happens Café"
        text="Please leave your feedback about our service by selecting one of the options below."
      />

      <Options
        feedbackCount={totalFeedback}
        options={options}
        onClick={updateFeedback}
      />

      {totalFeedback < 1 ? (
        <Notification>No feedback yet</Notification>
      ) : (
        <Feedback
          total={totalFeedback}
          positive={positiveFeedback}
          feedback={feedback}
        />
      )}
    </div>
  );
}

export default App;
