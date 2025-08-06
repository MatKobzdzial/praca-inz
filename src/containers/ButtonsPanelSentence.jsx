import Button from "../components/Button";
import "../containersStyles/ButtonsPanelSentence.css";

export default function ButtonsPanelSentence() {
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
        <Button link="/fillingDisputePartiesData" blue_secondary>
          Powrót do uzupełniania danych stron sporu
        </Button>
      </div>
      <div className="uzupelnij-dane-stron-sporu">
        <Button link="/establishAccount" blue_primary>
          Zarejestruj wyrok
        </Button>
      </div>
    </>
  );
}
