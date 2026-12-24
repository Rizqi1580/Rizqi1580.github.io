"use client";

import { sprites } from "../sprites";
import useScrolled from "../useScrolled";
import PixelArt from "./PixelArt";
import T from "./T";

export default function ToTop() {
  const visible = useScrolled(500);

  return (
    <a href="#top" className="btn to-top" data-sound="naik" hidden={!visible}>
      <PixelArt sprite={sprites.up} scale={3} />
      <span className="sr-only">
        <T en="Back to top" id="Kembali ke atas" />
      </span>
    </a>
  );
}
