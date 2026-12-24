"use client";

import { useEffect, useRef } from "react";
import { isPlaying, playMusic, subscribeMusic } from "../music";
import T from "./T";

// Layar pembuka: browser baru mengizinkan suara setelah pengunjung menekan sesuatu.
// Tampil lewat <html data-gate>, yang dipasang bootScript di layout.js.
const root = () => document.documentElement;
const close = () => delete root().dataset.gate;

export default function Gate({ name }) {
  const start = useRef(null);

  useEffect(() => {
    if (!root().dataset.gate) return;
    start.current.focus({ preventScroll: true });
    // browser yang mengizinkan musik otomatis tidak perlu menunggu
    return subscribeMusic(() => isPlaying() && close());
  }, []);

  function enter() {
    playMusic();
    close();
  }

  return (
    <div className="gate" role="dialog" aria-modal="true" aria-labelledby="gate-name">
      <div className="posts" aria-hidden="true" />
      <div className="board title-board">
        <p id="gate-name" className="gate-name pixel">
          {name}
        </p>
        <button ref={start} type="button" className="btn pixel" data-sound="panen" onClick={enter}>
          <T en="Explore my work" id="Lihat karya saya" />
        </button>
      </div>
    </div>
  );
}
