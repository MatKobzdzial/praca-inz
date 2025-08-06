import InputField from "../components/InputField";
import Dropdown from "../components/Dropdown";
import Title from "../components/Title";
import Button from "../components/Button";
import RadioButton from "../components/RadioButton";
import SidePanel from "../components/SidePanel";
import "../containersStyles/MainApplicationParties.css";

export default function MainApplicationParties() {
  const typStrony = ["Osoba", "Firma"];
  const kancelaria = ["Baker McKenzie", "Kasińscy"];
  const pelnomocnik = ["Robert Iksiński", "Żaneta Gryka"];
  const mediator = ["Marek Markowski", "Izabela Igrekowa"];

  return (
    <>
      <div className="dane-strony">
        <Title>Powód</Title>
        <div className="dane-strony-fields ">
          <Dropdown options={typStrony}>Typ strony</Dropdown>
          <Title />
          <InputField>Identyfikator</InputField>
          <Button blue_secondary>Pobierz dane powoda</Button>
          <div className="hr" />
          <InputField disabled>Nazwa pełna</InputField>
          <InputField disabled>Zadłużenie</InputField>
          <InputField disabled>Adres</InputField>
          <RadioButton>Czy rezydent?</RadioButton>
        </div>
      </div>
      <div className="kancelaria">
        <Title>Kancelaria</Title>
        <div className="kancelaria-fields">
          <Dropdown options={kancelaria}>Kancelaria</Dropdown>
          <Dropdown options={pelnomocnik}>Pełnomocnik</Dropdown>
          <InputField>Numer rachunku</InputField>
        </div>
      </div>
      <div className="dane-strony">
        <Title>Pozwany</Title>
        <div className="dane-strony-fields ">
          <Dropdown options={typStrony}>Typ strony</Dropdown>
          <Title />
          <InputField>Identyfikator</InputField>
          <Button blue_secondary>Pobierz dane pozwanego</Button>
          <div className="hr" />
          <InputField disabled>Nazwa pełna</InputField>
          <InputField disabled>Zadłużenie</InputField>
          <InputField disabled>Adres</InputField>
          <RadioButton>Czy rezydent?</RadioButton>
        </div>
      </div>
      <div className="mediator">
        <Title>Mediator</Title>
        <div className="mediator-fields">
          <RadioButton>Czy sprawa z mediatorem?</RadioButton>
          <div className="hr" />
          <InputField>Sąd</InputField>
          <Dropdown options={mediator}>Mediator</Dropdown>
        </div>
      </div>
      <div className="side-panel">
        <SidePanel />
      </div>
    </>
  );
}
