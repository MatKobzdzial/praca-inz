import classNames from "classnames";
import "../styles/Checkbox.css";

export default function Checkbox({ children, options }) {
  let singleOption;
  if (options.length > 1) {
    singleOption = false;
  } else {
    singleOption = true;
  }

  const section = classNames({
    "section-inline": singleOption,
    "section-grid": !singleOption,
  });

  const header = classNames({
    "header-inline": singleOption,
    "header-grid": !singleOption,
  });

  return (
    <div className={section}>
      <h3 className={header}>{children}</h3>
      <div class="checkbox-grid">
        {options.map((option) => (
          <label key={option}>
            <input type="checkbox" class="checkbox" value={option} />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
