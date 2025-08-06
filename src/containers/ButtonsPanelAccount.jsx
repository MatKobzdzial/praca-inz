import Button from "../components/Button";
import "../containersStyles/ButtonsPanelAccount.css";

export default function ButtonsPanelAccount() {
  return (
    <>
      <div className="anuluj">
        <Button link="/" red_secondary>
          Anuluj wniosek
        </Button>
      </div>
      <div className="zamknij">
        <Button link="/" blue_secondary>
          Zamknij
        </Button>
      </div>
      <div className="zapisz">
        <Button link="/" blue_secondary>
          Zapisz dane na wniosku
        </Button>
      </div>
      <div className="powrot">
        <Button link="/registeringSentence" blue_secondary>
          Powrót do rejestrowania wyroku
        </Button>
      </div>
      <div className="uzupelnij-dane-stron-sporu">
        <Button link="/" blue_primary>
          Zakończ wniosek
        </Button>
      </div>
    </>
  );
}
