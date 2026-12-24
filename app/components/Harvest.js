"use client";

import { useRef, useState } from "react";
import T from "./T";

// Ladang: tiap petak satu proyek. Semua detail tetap ada di HTML, yang tidak dipilih disembunyikan.
export default function Harvest({ projects }) {
  const [active, setActive] = useState(0);
  const panel = useRef(null);

  function pick(i) {
    setActive(i);
    // di HP papan detail ada di bawah ladang, jadi bawa ke layar
    if (window.matchMedia("(max-width: 800px)").matches) {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      requestAnimationFrame(() => panel.current?.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" }));
    }
  }

  return (
    <div className="harvest">
      <div className="plots">
        {projects.map((project, i) => (
          <button key={project.title} type="button" className="plot" data-sound="panen" aria-pressed={i === active} onClick={() => pick(i)}>
            <span className={`crop crop-${project.crop}`} aria-hidden="true" />
            <span className="sign pixel">{project.plot ? <T t={project.plot} /> : project.title}</span>
          </button>
        ))}
      </div>

      <div className="board detail" ref={panel} aria-live="polite">
        {projects.map((project, i) => (
          <article key={project.title} hidden={i !== active}>
            <h3>{project.plot ? <T t={project.plot} /> : project.title}</h3>
            <p className="kind pixel">
              <T t={project.category} />
            </p>
            {project.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="shot" src={project.image} alt={`Screenshot of ${project.title}`} />
            )}
            <p className="desc">
              <T t={project.description} />
            </p>
            {project.facts?.length > 0 && (
              <dl className="facts">
                {project.facts.map((fact) => (
                  <div key={fact.label.en}>
                    <dt>
                      <T t={fact.label} />
                    </dt>
                    <dd>{typeof fact.value === "string" ? fact.value : <T t={fact.value} />}</dd>
                  </div>
                ))}
              </dl>
            )}
            <p className="links">
              {project.links.map((link) => (
                <a key={link.href} className="btn pixel" href={link.href} target="_blank" rel="noreferrer">
                  <T t={link.label} />
                </a>
              ))}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
