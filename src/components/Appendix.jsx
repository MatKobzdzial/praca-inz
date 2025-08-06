import "../styles/Appendix.css";
import Button from "./Button";

export default function Appendix() {
  return (
    <div className="appendix-container">
      <p className="appendix-name">Załącznik</p>
      <div className="appendix-inner-div">
        <p className="appendix-text">
          Wybierz plik z komputera lub przeciągnij go tutaj
        </p>
        <div className="appendix-icon"></div>
      </div>
      <Button blue_secondary>Dodaj kolejny załącznik</Button>
    </div>
  );
}
