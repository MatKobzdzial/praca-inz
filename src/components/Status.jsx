import "../styles/Status.css";

export default function Status({ children }) {
  return (
    <div className="container">
      <p className="label">Status:</p>
      <p className="status">{children}</p>
    </div>
  );
}
