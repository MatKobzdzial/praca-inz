import "../containersStyles/MainApplication.css";
import Title from "../components/Title";
import InputField from "../components/InputField";
import Checkbox from "../components/Checkbox";
import RadioButton from "../components/RadioButton";
import Appendix from "../components/Appendix";
import SidePanel from "../components/SidePanel";

export default function MainApplication() {
  const wykonaneCzynnosciProcesowe = [
    "Złożono pozew",
    "Odbyła się rozprawa",
    "Ogłoszono wyrok",
    "Złożono apelację",
    "Złożono skargę kasacyjną",
  ];

  const stanDokumentowIDowodow = [
    "Wniosek dowodowy",
    "Opinia biegłego",
    "Dokumenty do akt",
  ];
  return (
    <>
      <div className="dane-podstawowe">
        <Title>Dane podstawowe</Title>
        <div className="dane-podstawowe-fields">
          <InputField>Sygnatura akt</InputField>
          <InputField>Data wpływu</InputField>
          <InputField>Rodzaj orzeczenia</InputField>
          <InputField>Rodzaj postępowania</InputField>
          <InputField>Kurator</InputField>
          <InputField>Organ</InputField>
          <InputField>Status sprawy</InputField>
          <InputField>Orzeczenie</InputField>
          <div className="hr" />
          <InputField>Wartość przedmiotu sporu</InputField>
          <Checkbox options={wykonaneCzynnosciProcesowe}>
            Wykonane czynności procesowe
          </Checkbox>
        </div>
      </div>
      <div className="zalaczniki">
        <Title>Załączniki</Title>
        <div className="zalaczniki-fields">
          <Appendix />
        </div>
      </div>
      <div className="potracenia">
        <Title>Potrącenia</Title>
        <div className="potracenia-fields">
          <InputField>Skarżący</InputField>
          <InputField>Kwota potrącenia</InputField>
          <RadioButton>Czy sprawa toczy się z urzędu?</RadioButton>
          <InputField>Przedmiot sporu</InputField>
          <Title></Title>
          <Title></Title>
          <InputField>Termin rozprawy</InputField>
          <Title></Title>
          <Checkbox options={stanDokumentowIDowodow}>
            Stan dokumentów i dowodów
          </Checkbox>
        </div>
      </div>
      <div className="side-panel">
        <SidePanel />
      </div>
    </>
  );
}
