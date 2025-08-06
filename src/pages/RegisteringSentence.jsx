import Information from "../components/Information";
import Status from "../components/Status";
import MainGrid from "../containers/MainGrid";
import Navbar from "../containers/Navbar";
import ButtonsPanelSentence from "../containers/ButtonsPanelSentence";
import MainApplicationSentence from "../containers/MainApplicationSentence";

export default function RegisteringSentence() {
  return (
    <div className="main-screen">
      <Navbar>
        <Information label={"Numer wniosku:"} information={"RWS123456"} />
        <Status>Rejestrowanie wyroku</Status>
        <Information label={"Użytkownik:"} information={"Ewa Bankowa"} />
      </Navbar>
      <MainGrid>
        <MainApplicationSentence />
        <ButtonsPanelSentence />
      </MainGrid>
    </div>
  );
}
