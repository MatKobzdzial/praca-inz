import "../styles/InputNoLabel.css";

export default function InputNoLabel({ disabled }) {
  return (
    <>
      {disabled ? (
        <input
          className="input-field-disabled"
          placeholder="Input"
          disabled
        ></input>
      ) : (
        <input className="input-field" placeholder="Input"></input>
      )}
    </>
  );
}
