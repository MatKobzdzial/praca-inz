import Button from "../components/Button";
import Dropdown from "../components/Dropdown";
import InputField from "../components/InputField";
import Title from "../components/Title";
import Checkbox from "../components/Checkbox";
import MainGrid from "../containers/MainGrid";
import CheckboxNoLabel from "../components/CheckboxNoLabel";
import "../containersStyles/MotionSearch.css";

export default function MotionSearch() {
  const statusWniosku = [
    "Uzupełnianie danych sporu",
    "Uzupełnianie danych stron sporu",
    "Rejestrowanie wyroku",
    "Zakładanie rachunków",
    "Generowanie ugody",
  ];

  const headers = [
    "Numer wniosku",
    "Powód",
    "Pozwany",
    "Status wniosku",
    "Sentencja",
    "Pozew zbiorowy",
    "Waluta kredytu",
  ];

  const applications = [
    {
      nr: "RWS987654",
      powod: "Krzysztof Ikiński",
      pozwany: "Santander",
      status: "Uzupełnianie stron sporu",
      sentencja: "Nadużycie klauzuli waloryzacyjnej",
      waluta: "PLN",
    },
    {
      nr: "RWS019283",
      powod: "Alberta Bankowa",
      pozwany: "ING",
      status: "Generowanie ugody",
      sentencja: "Stary portfel",
      waluta: "CHF",
    },
    {
      nr: "RWS918643",
      powod: "Eliza Cedryńska",
      pozwany: "mBank",
      status: "Zakładanie rachunków",
      sentencja: "Nadużycie klauzuli waloryzacyjnej",
      waluta: "PLN",
    },
    {
      nr: "RWS012863",
      powod: "Ignacy Cesyński",
      pozwany: "Pekao",
      status: "Generowanie ugody",
      sentencja: "Sankcje kredytu darmowego",
      waluta: "PLN",
    },
    {
      nr: "RWS926012",
      powod: "Barbara Stornowska",
      pozwany: "BGK",
      status: "Uzupełnianie danych stron sporu",
      sentencja: "Abuzywność klauzuli starego portfela",
      waluta: "EUR",
    },
    {
      nr: "RWS920751",
      powod: "Władysław Ugodowy",
      pozwany: "SGB",
      status: "Uzupełnianie stron sporu",
      sentencja: "Sankcje kredytu darmowego",
      waluta: "CHF",
    },
    {
      nr: "RWS098267",
      powod: "Patrycja Sporna",
      pozwany: "Alior Bank",
      status: "Zakładanie rachunków",
      sentencja: "Nadużycie klauzuli waloryzacyjnej",
      waluta: "PLN",
    },
    {
      nr: "RWS901264",
      powod: "Tadeusz Wyrokowy",
      pozwany: "Millenium",
      status: "Zakładanie rachunków",
      sentencja: "Abuzywność klauzuli starego portfela",
      waluta: "PLN",
    },
    {
      nr: "RWS569683",
      powod: "Danuta Walutowa",
      pozwany: "BNP Paribas",
      status: "Generowanie ugody",
      sentencja: "Nadużycie klauzuli waloryzacyjnej",
      waluta: "EUR",
    },
    {
      nr: "RWS098647",
      powod: "Herbert Zasądzający",
      pozwany: "Velo",
      status: "Uzupełnianie danych stron sporu",
      sentencja: "Abuzywność klauzuli starego portfela",
      waluta: "GBP",
    },
  ];

  const waluta = ["PLN", "EUR", "CHF", "GBP"];

  return (
    <div className="main-screen">
      <MainGrid>
        <div className="kryteria-wyszukiwania">
          <Title>Kryteria wyszukiwania</Title>
          <div className="kryteria-wyszukiwania-fields">
            <InputField>Numer wniosku</InputField>
            <InputField>Powód</InputField>
            <InputField>Pozwany</InputField>
            <Dropdown options={statusWniosku}>Status wniosku</Dropdown>
            <InputField>Sentencja</InputField>
            <Checkbox options={[""]}>Pokaż tylko pozwy zbiorowe</Checkbox>
            <Dropdown options={waluta}>Waluta kredytu</Dropdown>
            <Checkbox options={[""]}>Pokaż tylko niepodjęte wnioski</Checkbox>
            <div className="filtruj">
              <Button blue_secondary>Filtruj</Button>
            </div>
            <div className="nowy-wniosek">
              <Button link="/fillingDisputeData" blue_primary>
                Złóż nowy wniosek
              </Button>
            </div>
          </div>
        </div>
        <div className="wnioski">
          <table>
            <tr>
              {headers.map((header) => (
                <th>{header}</th>
              ))}
            </tr>
            {applications.map((application) => (
              <tr>
                <td>{application.nr}</td>
                <td>{application.powod}</td>
                <td>{application.pozwany}</td>
                <td>{application.status}</td>
                <td>{application.sentencja}</td>
                <td>
                  <CheckboxNoLabel />
                </td>
                <td>{application.waluta}</td>
              </tr>
            ))}
          </table>
        </div>
      </MainGrid>
    </div>
  );
}
