import Button from "../components/Button";
import "../containersStyles/ButtonsPanelParties.css";

export default function ButtonsPanelParties() {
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
        <Button link="/fillingDisputeData" blue_secondary>
          Powrót do uzupełniania danych sporu
        </Button>
      </div>
      <div className="uzupelnij-dane-stron-sporu">
        <Button link="/registeringSentence" blue_primary>
          Do rejestrowania wyroku
        </Button>
      </div>
    </>
  );
}
