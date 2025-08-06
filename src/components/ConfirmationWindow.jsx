import Button from "./Button";
import "../styles/ConfirmationWindow.css";

export default function ConfirmationWindow({ children, cancelling }) {
  return (
    <div class="confirm-box">
      <div class="confirm-header">Potwierdzenie</div>
      <div class="confirm-body">
        <p>{children}</p>
        <div class="confirm-buttons">
          {cancelling ? (
            <>
              <Button red_secondary>Tak</Button>
              <Button blue_primary>Nie</Button>
            </>
          ) : (
            <>
              <Button blue_secondary>Nie</Button>
              <Button blue_primary>Tak</Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
