"use client";

import { useSyncExternalStore } from "react";
import { sprites } from "../sprites";
import useScrolled from "../useScrolled";
import Music from "./Music";
import PixelArt from "./PixelArt";
import SoundToggle from "./SoundToggle";
import T from "./T";

const links = [
  { href: "#projects", en: "Projects", id: "Proyek" },
  { href: "#skills", en: "Skills", id: "Keahlian" },
  { href: "#experience", en: "Experience", id: "Pengalaman" },
  { href: "#about", en: "About", id: "Tentang" },
  { href: "#contact", en: "Contact", id: "Kontak" },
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
  const scrolled = useScrolled(8);

  return (
    <header className={`header${scrolled ? " is-scrolled" : ""}`}>
      <div className="wrap header-row">
        <a href="#top" className="logo pixel">
          <PixelArt sprite={sprites.sprout} scale={3} />
          <span className="logo-name">{handle}</span>
        </a>
        <nav className="nav pixel" aria-label="Main">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              <T en={link.en} id={link.id} />
            </a>
          ))}
        </nav>
        <span className="audio">
          <Music lang={lang} />
          <SoundToggle lang={lang} />
        </span>
        <span className="lang-toggle pixel" role="group" aria-label="Language">
          {["en", "id"].map((code) => (
            <button key={code} type="button" aria-pressed={lang === code} onClick={() => applyLang(code)}>
              {code.toUpperCase()}
            </button>
          ))}
        </span>
      </div>
    </header>
  );
}
