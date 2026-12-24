"use client";

import { useState } from "react";
import T from "./T";

// Isi tas: tiap alat satu kelompok keahlian.
export default function Bag({ items }) {
  const [active, setActive] = useState(0);

  return (
    <div className="board bag">
      <div>
        <h2>
          <T en="What's in my bag" id="Isi tas saya" />
        </h2>
        <div className="slots">
          {items.map((item, i) => (
            <button key={item.tool} type="button" className="slot sign" aria-pressed={i === active} onClick={() => setActive(i)}>
              <span className={`tool tool-${item.tool}`} aria-hidden="true" />
              <span className="slot-name pixel">
                <T t={item.title} />
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="bag-detail" aria-live="polite">
        {items.map((item, i) => (
          <article key={item.tool} hidden={i !== active}>
            <h3>
              <T t={item.title} />
            </h3>
            {item.text && (
              <p>
                <T t={item.text} />
              </p>
            )}
            <ul className="tags">
              {item.tools.map((tool) => (
                <li key={tool.en ?? tool}>{typeof tool === "string" ? tool : <T t={tool} />}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
