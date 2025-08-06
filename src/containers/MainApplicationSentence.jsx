import Dropdown from "../components/Dropdown";
import InputField from "../components/InputField";
import RadioButton from "../components/RadioButton";
import Title from "../components/Title";
import Checkbox from "../components/Checkbox";
import SidePanel from "../components/SidePanel";
import "../containersStyles/MainApplicationSentence.css";

export default function MainApplicationSentence() {
  const nazwaSadu = ["Sąd Rejonowy", "Sąd Apelacyjny", "Sąd Najwyższy"];
  const miasto = ["Warszawa", "Poznań", "Wrocław"];
  const nrWydzialu = ["I", "II", "III"];
  const wydzial = ["Wydział Pracy", "Wydział Gospodarczy"];
  const waluta = ["PLN", "EUR", "CHF", "GBP"];
  const sentencja = ["Nieważność", "Abuzywność", "Bezskuteczność"];
  const uzasadnienie = ["Nieważność", "Abuzywność", "Bezskuteczność"];
  const teoriaRozliczenia = ["Dwie kondykcje", "Teoria salda"];
  const kategoria = ["Stary portfel", "Waloryzacja", "Ubezpieczenie"];

  return (
    <>
      <div className="dane-sadu">
        <Title>Dane sądu</Title>
        <div className="dane-sadu-fields">
          <Dropdown options={nazwaSadu}>Pełna nazwa sądu</Dropdown>
          <Dropdown options={miasto}>Miasto</Dropdown>
          <Dropdown options={nrWydzialu}>Nr wydziału</Dropdown>
          <Dropdown options={wydzial}>Wydział</Dropdown>
        </div>
      </div>
      <div className="rozliczenie-wyroku">
        <Title>Rozliczenie wyroku</Title>
        <div className="rozliczenie-wyroku-fields">
          <InputField>Kwota kontraktu</InputField>
          <Dropdown options={waluta}>Waluta kontraktu</Dropdown>
          <InputField>Należność banku</InputField>
        </div>
      </div>
      <div className="dane-wyroku">
        <Title>Dane wyroku</Title>
        <div className="dane-wyroku-fields">
          <InputField>Data wyroku</InputField>
          <Dropdown options={sentencja}>Sentencja</Dropdown>
          <InputField>Treść wyroku</InputField>
          <Dropdown options={uzasadnienie}>Uzasadnienie</Dropdown>
          <Dropdown options={teoriaRozliczenia}>Teoria rozliczenia</Dropdown>
          <Dropdown options={kategoria}>Kategoria</Dropdown>
          <RadioButton>Czy wyrok jest prawomocny?</RadioButton>
          <Checkbox options={[""]}>Kredyt w obcej walucie</Checkbox>
        </div>
      </div>
      <div className="side-panel">
        <SidePanel />
      </div>
    </>
  );
}
