import { Pixelify_Sans, Silkscreen } from "next/font/google";
import "./globals.css";

const fontPixel = Pixelify_Sans({ subsets: ["latin"], variable: "--font-pixel" });
const fontLabel = Silkscreen({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-label" });

export const metadata = {
  title: "Rizqi Ar Rasyid | Portfolio",
  description:
    "Portfolio of Rizqi Ar Rasyid, Informatics Engineering student at Institut Teknologi Sepuluh Nopember.",
};

// jalan sebelum render: pulihkan bahasa tersimpan
const bootScript = `(function(){try{var d=document.documentElement;d.classList.add("js");var l=localStorage.getItem("lang");if(l==="id"||l==="en"){d.dataset.lang=l;d.lang=l;}}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-lang="en"
      className={`${fontPixel.variable} ${fontLabel.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
