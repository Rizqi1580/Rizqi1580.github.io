import { useSyncExternalStore } from "react";

function subscribe(callback) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

// true kalau halaman sudah digulir melewati sekian piksel
export default function useScrolled(distance) {
  return useSyncExternalStore(subscribe, () => window.scrollY > distance, () => false);
}
