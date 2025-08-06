import classNames from "classnames";
import "../styles/Button.css";
import { Link } from "react-router-dom";

export default function Button({
  children,
  blue_primary,
  blue_secondary,
  red_secondary,
  link,
}) {
  const buttonClass = classNames("button", {
    "button-blue-primary": blue_primary,
    "button-blue-secondary": blue_secondary,
    "button-red-secondary": red_secondary,
  });

  return (
    <button className={buttonClass}>
      <Link to={link}>{children}</Link>
    </button>
  );
}
