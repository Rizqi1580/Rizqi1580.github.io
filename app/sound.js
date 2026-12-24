// Efek suara dibuat langsung oleh browser (Web Audio), jadi tidak ada berkas suara.
// Tiap nada: [frekuensi Hz, mulai detik, lama detik]
const sounds = {
  klik: [[620, 0, 0.05], [930, 0.045, 0.07]],
  panen: [[523, 0, 0.07], [659, 0.06, 0.07], [784, 0.12, 0.12]],
  naik: [[392, 0, 0.06], [523, 0.05, 0.06], [784, 0.1, 0.12]],
};
const VOLUME = 0.05;

let context;
let on;

export function isSoundOn() {
  if (on === undefined) {
    try {
      on = localStorage.getItem("sound") !== "off";
    } catch {
      on = true;
    }
  }
  return on;
}

export function setSound(next) {
  on = next;
  try {
    localStorage.setItem("sound", next ? "on" : "off");
  } catch {}
  window.dispatchEvent(new Event("soundchange"));
}

export function subscribeSound(callback) {
  window.addEventListener("soundchange", callback);
  return () => window.removeEventListener("soundchange", callback);
}

export function playSound(name) {
  if (!isSoundOn() || !window.AudioContext) return;
  context ??= new AudioContext();
  if (context.state === "suspended") context.resume();

  for (const [pitch, delay, length] of sounds[name] ?? sounds.klik) {
    const start = context.currentTime + delay;
    const tone = context.createOscillator();
    const gain = context.createGain();
    tone.type = "square";
    tone.frequency.value = pitch;
    gain.gain.setValueAtTime(VOLUME, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    tone.connect(gain).connect(context.destination);
    tone.start(start);
    tone.stop(start + length);
  }
}
