import { Atkinson_Hyperlegible, Jersey_20 } from "next/font/google";
import "./globals.css";

const fontPixel = Jersey_20({ weight: "400", subsets: ["latin"], variable: "--font-pixel" });
const fontText = Atkinson_Hyperlegible({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-text" });

export const metadata = {
  title: "Rizqi Ar Rasyid | Portfolio",
  description:
    "Portfolio of Rizqi Ar Rasyid, Informatics Engineering student at Institut Teknologi Sepuluh Nopember.",
};

// jalan sebelum render: pulihkan bahasa tersimpan, tampilkan layar pembuka (Gate.js)
const bootScript = `(function(){try{var d=document.documentElement;d.dataset.gate="on";var l=localStorage.getItem("lang");if(l==="id"||l==="en"){d.dataset.lang=l;d.lang=l;}}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-lang="en" className={`${fontPixel.variable} ${fontText.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
