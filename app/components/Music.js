"use client";

import { useEffect, useSyncExternalStore } from "react";
import { DEFAULT_VOLUME, getVolume, isPlaying, setVolume, startMusic, subscribeMusic, toggleMusic } from "../music";
import { sprites } from "../sprites";
import PixelArt from "./PixelArt";

export default function Music({ lang }) {
  const playing = useSyncExternalStore(subscribeMusic, isPlaying, () => false);
  const volume = useSyncExternalStore(subscribeMusic, getVolume, () => DEFAULT_VOLUME);

  useEffect(startMusic, []);

  const label = { en: "Background music", id: "Musik latar" }[lang];

  return (
    <>
      <button type="button" className="icon-btn music-btn" aria-label={label} title={label} aria-pressed={playing} onClick={toggleMusic}>
        <PixelArt sprite={sprites.note} scale={3} />
      </button>
      <input
        type="range"
        className="volume"
        min="0"
        max="100"
        step="5"
        value={volume}
        aria-label={{ en: "Music volume", id: "Volume musik" }[lang]}
        onChange={(event) => setVolume(Number(event.target.value))}
      />
    </>
  );
}
