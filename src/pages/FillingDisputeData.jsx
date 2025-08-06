import Information from "../components/Information";
import Status from "../components/Status";
import MainGrid from "../containers/MainGrid";
import Navbar from "../containers/Navbar";
import ButtonsPanel from "../containers/ButtonsPanel";
import MainApplication from "../containers/MainApplication";

export default function FillingDisputeData() {
  return (
    <div className="main-screen">
      <Navbar>
        <Information label={"Numer wniosku:"} information={"RWS123456"} />
        <Status>Uzupełnianie danych sporu</Status>
        <Information label={"Użytkownik:"} information={"Ewa Bankowa"} />
      </Navbar>
      <MainGrid>
        <MainApplication />
        <ButtonsPanel />
      </MainGrid>
    </div>
  );
}
