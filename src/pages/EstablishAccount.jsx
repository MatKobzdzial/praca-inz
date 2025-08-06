import Information from "../components/Information";
import Status from "../components/Status";
import MainGrid from "../containers/MainGrid";
import Navbar from "../containers/Navbar";
import MainApplicationAccount from "../containers/MainApplicationAccount";
import ButtonsPanelAccount from "../containers/ButtonsPanelAccount";

export default function EstablishAccount() {
  return (
    <div className="main-screen">
      <Navbar>
        <Information label={"Numer wniosku:"} information={"RWS123456"} />
        <Status>Zakładanie rachunków</Status>
        <Information label={"Użytkownik:"} information={"Ewa Bankowa"} />
      </Navbar>
      <MainGrid>
        <MainApplicationAccount />
        <ButtonsPanelAccount />
      </MainGrid>
    </div>
  );
}
