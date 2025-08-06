import "../styles/Information.css";

export default function Information({ label, information }) {
  return (
    <div className="container">
      <p className="label-inf">{label}</p>
      <p className="information-inf">{information}</p>
    </div>
  );
}
