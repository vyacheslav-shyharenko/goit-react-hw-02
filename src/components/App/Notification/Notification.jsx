import style from "./Notification.module.css";

const Notification = ({ children }) => (
  <>
    <p className={style.notification}>{children}</p>
  </>
);

export default Notification;
