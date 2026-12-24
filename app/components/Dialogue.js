"use client";

import { useState } from "react";
import T from "./T";

// Kotak dialog ala game: satu kalimat tampil, tombol membuka yang berikutnya.
export default function Dialogue({ greeting, name, lines }) {
  const [step, setStep] = useState(0);
  const last = step === lines.length - 1;

  return (
    <div className="board dialogue">
      <div className="speech">
        <h2>
          <T t={greeting} /> {name}
        </h2>
        <div className="lines" aria-live="polite">
          {lines.map((line, i) => (
            <p key={line.en} className={i === step ? "is-now" : ""} aria-hidden={i !== step}>
              <T t={line} />
            </p>
          ))}
        </div>
        <button type="button" className="btn pixel" onClick={() => setStep(last ? 0 : step + 1)}>
          {last ? <T en="Start over" id="Ulangi dari awal" /> : <T en="Next" id="Lanjut" />}
        </button>
      </div>
      <div className="portrait" role="img" aria-label="Pixel portrait of a farmer in a woven hat" />
    </div>
  );
}
