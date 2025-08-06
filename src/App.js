import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import MotionSearch from "./pages/MotionSearch";
import FillingDisputeData from "./pages/FillingDisputeData";
import FillingDisputePartiesData from "./pages/FillingDisputePartiesData";
import RegisteringSentence from "./pages/RegisteringSentence";
import EstablishAccount from "./pages/EstablishAccount";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MotionSearch />} />
        <Route path="/fillingDisputeData" element={<FillingDisputeData />} />
        <Route
          path="/fillingDisputePartiesData"
          element={<FillingDisputePartiesData />}
        />
        <Route path="/registeringSentence" element={<RegisteringSentence />} />
        <Route path="/establishAccount" element={<EstablishAccount />} />
      </Routes>
    </BrowserRouter>
  );
}
