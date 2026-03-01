import { DM_Serif_Display, Space_Grotesk } from "next/font/google";
import "./globals.css";

const fontSans = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fontDisplay = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata = {
  title: "Rizqi Ar Rasyid | Portfolio",
  description:
    "Portfolio of Rizqi Ar Rasyid, Informatics Engineering student at Institut Teknologi Sepuluh Nopember.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${fontSans.variable} ${fontDisplay.variable}`}>{children}</body>
    </html>
  );
}
