import { useState } from "react";
import styles from "./button.module.css";

export default function ProductButton() {
  const [active, setActive] = useState(0);
  const buttons = ["Featured", "New Arrivals", "On-Sale"];

  return (
    <div style={{ display: "flex", gap: "10px" , justifyContent:"center", marginTop: "20px"}}>
      {buttons.map((btn, index) => (
        <button
          key={btn}
          onClick={() => setActive(index)}
          className={`${styles.btn} ${active === index ? styles.active : ""}`}
        >
          {btn}
        </button>
      ))}
    </div>
  );
}