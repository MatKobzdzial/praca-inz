import "../styles/RadioButton.css";

export default function RadioButton({ children }) {
  return (
    <div class="rb-section">
      <h3 class="rb-header">{children}</h3>
      <div class="rb-checkbox-grid">
        <label>
          <input
            type="radio"
            class="radio-button"
            name="status"
            value="Tak"
          ></input>
          <span>Tak</span>
        </label>
        <label>
          <input
            type="radio"
            class="radio-button"
            name="status"
            value="Nie"
          ></input>
          <span>Nie</span>
        </label>
      </div>
    </div>
  );
}
