// tiap karakter = warna di palette, "." = transparan

const leaf = { G: "#2f6b2a", g: "#4f9a3a", l: "#7cc24e" };

const ink = { k: "currentColor" };

export const sprites = {
  note: {
    palette: ink,
    rows: ["..kkkkkk", "..kkkkkk", "..k....k", "..k....k", "..k....k", ".kk...kk", "kkk..kkk", "kk...kk."],
  },

  speaker: {
    palette: ink,
    rows: ["...k..k.", "..kk...k", "kkkk.k.k", "kkkk.k.k", "kkkk.k.k", "kkkk.k.k", "..kk...k", "...k..k."],
  },

  speakerOff: {
    palette: ink,
    rows: ["...k....", "..kk....", "kkkk....", "kkkk.k.k", "kkkk..k.", "kkkk.k.k", "..kk....", "...k...."],
  },

  up: {
    palette: ink,
    rows: ["...kk...", "..kkkk..", ".kkkkkk.", "kkkkkkkk", "...kk...", "...kk...", "...kk...", "...kk..."],
  },

  sun: {
    palette: { s: "#ffd84a", S: "#f7a531", c: "#fff3a8" },
    rows: [
      "...ssss...",
      ".ssssssss.",
      ".scssssss.",
      "sccssssssS",
      "scsssssssS",
      "ssssssssSS",
      "ssssssssSS",
      ".ssssssSS.",
      ".sssSSSSS.",
      "...SSSS...",
    ],
  },

  cloud: {
    palette: { w: "#ffffff", s: "#d7ebf5" },
    rows: [
      "....wwww........",
      "..wwwwwwww.www..",
      ".wwwwwwwwwwwwww.",
      "wwwwwwwwwwwwwwww",
      "swwwwwwwwwwwwwws",
      ".ssssssssssssss.",
    ],
  },

  house: {
    palette: { r: "#b8452f", R: "#8f3a26", c: "#8a7a6a", w: "#c4553a", W: "#a8452f", d: "#3b2416", k: "#3b2416" },
    rows: [
      "......rrrr......",
      ".....rrrrrr.cc..",
      "....rrrrrrrrcc..",
      "...rrrrrrrrrr...",
      "..rrrrrrrrrrrr..",
      ".RRRRRRRRRRRRRR.",
      "..wwwwwwwwwwww..",
      "..wwwwwwwwwwww..",
      "..wwwwwddwwwww..",
      "..wwwwwddwwwww..",
      "..wwwwwddwwwwW..",
      "..WWWWWddWWWWW..",
    ],
  },

  seed: {
    palette: { ...leaf, d: "#8a5a35" },
    rows: ["l..l", "lggl", ".g..", ".g..", "dddd"],
  },

  sprout: {
    palette: { ...leaf, d: "#8a5a35", D: "#5e3a22" },
    rows: [
      ".ll..ll.",
      "lllg.gll",
      ".lggggl.",
      "...gg...",
      "...gg...",
      ".dddddd.",
      "dDdddDdd",
      ".DDDDDD.",
    ],
  },

  harvest: {
    palette: { p: "#f28a2e", P: "#d9662a", c: "#ffd84a", ...leaf, d: "#8a5a35" },
    rows: [".ppp.", "ppcpp", ".pPp.", "l.g..", "lgg..", "..g..", "ddddd"],
  },

  web: {
    palette: { k: "#3b2416", s: "#5ec8e0", S: "#3a9cc0", w: "#c9f2fb", c: "#ffd84a" },
    rows: [
      "kkkkkkkkkkkk",
      "kwssssssssSk",
      "kscccsccssSk",
      "ksssccccsSSk",
      "ksccsssssSSk",
      "kssssssssSSk",
      "kSSSSSSSSSSk",
      "kkkkkkkkkkkk",
      ".....kk.....",
      "...kkkkkk...",
    ],
  },

  game: {
    palette: { p: "#d9553b", P: "#a33a28", w: "#ff9a80", b: "#3b2416", y: "#ffd84a" },
    rows: [
      "...pppppppp...",
      ".pwpppppppppp.",
      "ppbpppppppyppp",
      "pbbbpppppypypp",
      "ppbpppppppyppp",
      "PpppPPPPPPpppP",
      "PPPP......PPPP",
      ".PP........PP.",
    ],
  },

  data: {
    palette: { k: "#3b2416", g: "#4f9a3a", y: "#f5b82e", r: "#d9553b" },
    rows: [
      "k...........",
      "k.......rr..",
      "k.......rr..",
      "k....yy.rr..",
      "k....yy.rr..",
      "k.gg.yy.rr..",
      "k.gg.yy.rr..",
      "k.gg.yy.rr..",
      "kkkkkkkkkkkk",
    ],
  },
};
