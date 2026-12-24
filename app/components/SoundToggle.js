"use client";

import { useEffect, useSyncExternalStore } from "react";
import { isSoundOn, playSound, setSound, subscribeSound } from "../sound";
import { sprites } from "../sprites";
import PixelArt from "./PixelArt";

// Satu pendengar untuk semua tombol dan tautan. Suara lain dipilih lewat atribut data-sound.
function onClick(event) {
  const target = event.target.closest?.("a, button, summary");
  if (target) playSound(target.dataset.sound);
}

export default function SoundToggle({ lang }) {
  const on = useSyncExternalStore(subscribeSound, isSoundOn, () => true);

  useEffect(() => {
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const label = on
    ? { en: "Turn off sound effects", id: "Matikan efek suara" }
    : { en: "Turn on sound effects", id: "Nyalakan efek suara" };

  return (
    <button type="button" className="icon-btn" aria-label={label[lang]} title={label[lang]} onClick={() => setSound(!on)}>
      <PixelArt sprite={on ? sprites.speaker : sprites.speakerOff} scale={3} />
    </button>
  );
}
