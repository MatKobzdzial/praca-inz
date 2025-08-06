import "../styles/InputField.css";

export default function InputField({ children, disabled }) {
  return (
    <div className="input-field-container">
      <label className="input-field-label">{children}</label>
      {disabled ? (
        <input
          className="input-field-disabled"
          placeholder="Input"
          disabled
        ></input>
      ) : (
        <input className="input-field" placeholder="Input"></input>
      )}
    </div>
  );
}
