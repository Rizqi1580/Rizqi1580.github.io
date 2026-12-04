"use client";

import { useState } from "react";
import { sprites } from "../sprites";
import PixelArt from "./PixelArt";
import T from "./T";

export default function ProjectList({ projects, children }) {
  const [active, setActive] = useState(0);
  const current = projects[active];

  return (
    <div className="projects">
      <div>
        <ol className="project-list">
          {projects.map((project, i) => (
            <li key={project.title}>
              <a
                href={project.demo ?? project.repo}
                target="_blank"
                rel="noreferrer"
                className={`project-row${i === active ? " is-active" : ""}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <span className="project-index">{String(i + 1).padStart(2, "0")}</span>
                <span className="project-title">{project.title}</span>
                <span className="project-meta">
                  <T t={project.category} />
                </span>
              </a>
            </li>
          ))}
        </ol>
        {children}
      </div>

      <aside className="project-preview" aria-live="polite">
        <div className="frame">
          <div className="frame-inner">
            {current.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={current.image} alt={`Screenshot of ${current.title}`} />
            ) : (
              <PixelArt sprite={sprites[current.icon]} scale={8} />
            )}
          </div>
        </div>
        <p className="project-desc">
          <T t={current.description} />
        </p>
        <p className="label">{current.tech}</p>
        <p className="project-links">
          {current.demo && (
            <a className="text-link" href={current.demo} target="_blank" rel="noreferrer">
              <T en="Live site" id="Lihat web" /> ↗
            </a>
          )}
          {current.repo && (
            <a className="text-link" href={current.repo} target="_blank" rel="noreferrer">
              <T en="Source code" id="Kode sumber" /> ↗
            </a>
          )}
        </p>
      </aside>
    </div>
  );
}
