import classNames from "classnames";
import "../styles/Message.css";

export default function Message({ children, information, success, warning }) {
  const messageBox = classNames("message-box", {
    "information-box": information,
    "success-box": success,
    "warning-box": warning,
  });

  const messageHeader = classNames("message-header", {
    "information-header": information,
    "success-header": success,
    "warning-header": warning,
  });

  return (
    <div className={messageBox}>
      <div className={messageHeader}>
        <span>Komunikat</span>
        <button class="close-btn" aria-label="Zamknij">
          &times;
        </button>
      </div>
      <div class="message-body">{children}</div>
    </div>
  );
}
