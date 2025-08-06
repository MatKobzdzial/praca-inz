import "../styles/Dropdown.css";

export default function Dropdown({ children, options }) {
  return (
    <div className="container-dd">
      <label className="label-dd">{children}</label>
      <div className="dropdown-container">
        <select className="dropdown" name="dropdown">
          <option value="" disabled selected hidden>
            {" "}
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
