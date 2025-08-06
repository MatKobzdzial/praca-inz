import Button from "../components/Button";
import InputField from "../components/InputField";
import SidePanel from "../components/SidePanel";
import Title from "../components/Title";
import Text from "../components/Text";
import InputNoLabel from "../components/InputNoLabel";
import CheckboxNoLabel from "../components/CheckboxNoLabel";
import "../containersStyles/MainApplicationAccount.css";

export default function MainApplicationAccount() {
  const headers = ["Identyfikator", "Imię", "Nazwisko"];
  const rachunki = ["Typ", "Czy zakładany?"];
  return (
    <>
      <div className="posiadacze-rachunkow">
        <Title>Posiadacze rachunków</Title>
        <div className="posiadacze-rachunkow-fields">
          {headers.map((header) => (
            <Text key={header}>{header}</Text>
          ))}
          <InputNoLabel disabled />
          <InputNoLabel disabled />
          <InputNoLabel disabled />
          <InputNoLabel disabled />
          <InputNoLabel disabled />
          <InputNoLabel disabled />
        </div>
      </div>
      <div className="rachunki">
        <Title>Rachunki</Title>
        <div className="rachunki-fields">
          {rachunki.map((header) => (
            <Text key={header}>{header}</Text>
          ))}
          <InputNoLabel />
          <CheckboxNoLabel />
          <InputNoLabel />
          <CheckboxNoLabel />
          <InputNoLabel />
          <CheckboxNoLabel />
          <Title />
          <Button blue_secondary>Załóż wybrane rachunki</Button>
        </div>
      </div>
      <div className="informacje-o-kontrakcie">
        <Title>Informacje o kontrakcie</Title>
        <div className="informacje-o-kontrakcie-fields">
          <InputField disabled>Numer kontraktu</InputField>
          <InputField disabled>Numer umowy</InputField>
          <InputField disabled>Status</InputField>
          <InputField disabled>Data umowy</InputField>
          <InputField disabled>Należność PLN</InputField>
          <InputField disabled>Zobowiązanie PLN</InputField>
          <Title />
          <Button blue_secondary>Sprawdź operacje kontraktu</Button>
        </div>
      </div>
      <div className="side-panel">
        <SidePanel />
      </div>
    </>
  );
}
