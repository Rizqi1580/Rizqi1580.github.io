// Musik latar: pemutar YouTube tersembunyi yang dikendalikan dari navbar.
import { music } from "./data";

export const DEFAULT_VOLUME = 35;

let player; // terisi setelah pemutar siap
let loading = false;
let playing = false;
let wanted; // pilihan pengunjung, menyala kecuali pernah dimatikan
let volume;

const listeners = new Set();
const emit = () => listeners.forEach((listener) => listener());

function read(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}

export function subscribeMusic(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const isPlaying = () => playing;

export function getVolume() {
  if (volume === undefined) {
    const saved = read("musicVolume");
    volume = saved === null ? DEFAULT_VOLUME : Math.min(100, Math.max(0, Number(saved) || 0));
  }
  return volume;
}

export function setVolume(next) {
  volume = next;
  save("musicVolume", next);
  player?.setVolume(next);
  emit();
}

export function toggleMusic() {
  wanted = !playing;
  save("music", wanted ? "on" : "off");
  if (wanted) play();
  else player?.pauseVideo();
}

function play() {
  if (player) player.playVideo();
  else load();
}

function load() {
  if (loading) return;
  loading = true;

  const box = document.createElement("div");
  box.className = "music-player";
  box.inert = true;
  const slot = box.appendChild(document.createElement("div"));
  document.body.append(box);

  window.onYouTubeIframeAPIReady = () => {
    new window.YT.Player(slot, {
      host: "https://www.youtube-nocookie.com",
      videoId: music.youtubeId,
      playerVars: { controls: 0, disablekb: 1, playsinline: 1 },
      events: { onReady, onStateChange, onError },
    });
  };
  const script = document.createElement("script");
  script.src = "https://www.youtube.com/iframe_api";
  document.head.append(script);
}

function onReady(event) {
  player = event.target;
  player.setVolume(getVolume());
  if (wanted && !document.hidden) player.playVideo();
}

function onStateChange({ data }) {
  const { PLAYING, PAUSED, ENDED } = window.YT.PlayerState;
  if (data === ENDED) player.playVideo();
  if (data !== PLAYING && data !== PAUSED) return;
  playing = data === PLAYING;
  if (playing) stopWaiting();
  emit();
}

// video dihapus, tidak boleh di-embed, atau koneksi putus: tombol kembali ke posisi mati
function onError() {
  playing = false;
  emit();
}

// Browser memblokir suara sebelum pengunjung menekan sesuatu, jadi coba lagi pada tekanan pertama.
function onFirstPress(event) {
  // tombol musik mengurus dirinya sendiri lewat toggleMusic
  if (wanted && !event.target.closest?.(".music-btn")) play();
}

function stopWaiting() {
  document.removeEventListener("pointerup", onFirstPress);
  document.removeEventListener("keydown", onFirstPress);
}

// jeda saat pengunjung pindah tab, misalnya setelah membuka tautan proyek
function onVisibility() {
  if (document.hidden) player?.pauseVideo();
  else if (wanted) play();
}

export function startMusic() {
  wanted = read("music") !== "off";
  if (wanted) load();
  document.addEventListener("pointerup", onFirstPress);
  document.addEventListener("keydown", onFirstPress);
  document.addEventListener("visibilitychange", onVisibility);
  return () => {
    stopWaiting();
    document.removeEventListener("visibilitychange", onVisibility);
  };
}
