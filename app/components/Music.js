"use client";

import { useState } from "react";
import { music } from "../data";
import { sprites } from "../sprites";
import PixelArt from "./PixelArt";

// Musik latar dari YouTube. Pemutarnya baru dimuat saat tombol ditekan, dan harus tetap terlihat (aturan YouTube).
export default function Music({ lang }) {
  const [open, setOpen] = useState(false);
  const label = { en: "Background music", id: "Musik latar" }[lang];

  return (
    <>
      <button type="button" className="icon-btn" aria-label={label} title={label} aria-pressed={open} onClick={() => setOpen(!open)}>
        <PixelArt sprite={sprites.note} scale={3} />
      </button>
      {open && (
        <div className="radio sign">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${music.youtubeId}?autoplay=1&loop=1&playlist=${music.youtubeId}&playsinline=1`}
            title={music.title}
            allow="autoplay; encrypted-media"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      )}
    </>
  );
}
