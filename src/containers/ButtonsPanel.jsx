import Button from "../components/Button";
import "../containersStyles/ButtonsPanel.css";

export default function ButtonsPanel() {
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
      <div className="uzupelnij-dane-stron-sporu">
        <Button link="/fillingDisputePartiesData" blue_primary>
          Uzupełnij dane stron sporu
        </Button>
      </div>
    </>
  );
}
