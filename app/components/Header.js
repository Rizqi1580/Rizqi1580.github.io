"use client";

import { useSyncExternalStore } from "react";
import { sprites } from "../sprites";
import PixelArt from "./PixelArt";
import T from "./T";

const links = [
  { href: "#case-study", en: "Case study", id: "Studi kasus" },
  { href: "#projects", en: "Projects", id: "Proyek" },
  { href: "#experience", en: "Experience", id: "Pengalaman" },
];

// bahasa aktif disimpan di <html data-lang>
function applyLang(next) {
  const root = document.documentElement;
  root.dataset.lang = next;
  root.lang = next;
  try {
    localStorage.setItem("lang", next);
  } catch {}
  window.dispatchEvent(new Event("langchange"));
}

function subscribeLang(callback) {
  window.addEventListener("langchange", callback);
  return () => window.removeEventListener("langchange", callback);
}

const readLang = () => (document.documentElement.dataset.lang === "id" ? "id" : "en");

export default function Header({ handle }) {
  const lang = useSyncExternalStore(subscribeLang, readLang, () => "en");

  return (
    <header className="header container">
      <a href="#top" className="logo">
        <PixelArt sprite={sprites.sprout} scale={3} />
        {handle}
      </a>
      <nav className="nav" aria-label="Main">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            <T en={link.en} id={link.id} />
          </a>
        ))}
        <a href="#contact" className="nav-cta">
          <T en="Contact" id="Kontak" /> ▸
        </a>
        <span className="lang-toggle" role="group" aria-label="Language">
          {["en", "id"].map((code) => (
            <button
              key={code}
              type="button"
              aria-pressed={lang === code}
              className={lang === code ? "is-active" : ""}
              onClick={() => applyLang(code)}
            >
              {code.toUpperCase()}
            </button>
          ))}
        </span>
      </nav>
    </header>
  );
}
