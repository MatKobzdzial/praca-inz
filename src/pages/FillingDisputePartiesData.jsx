import Information from "../components/Information";
import Status from "../components/Status";
import MainGrid from "../containers/MainGrid";
import Navbar from "../containers/Navbar";
import ButtonsPanelParties from "../containers/ButtonsPanelParties";
import MainApplicationParties from "../containers/MainApplicationParties";

export default function FillingDisputePartiesData() {
  return (
    <div className="main-screen">
      <Navbar>
        <Information label={"Numer wniosku:"} information={"RWS123456"} />
        <Status>Uzupełnianie danych stron sporu</Status>
        <Information label={"Użytkownik:"} information={"Ewa Bankowa"} />
      </Navbar>
      <MainGrid>
        <MainApplicationParties />
        <ButtonsPanelParties />
      </MainGrid>
    </div>
  );
}
