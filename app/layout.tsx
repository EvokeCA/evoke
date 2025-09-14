import type { Metadata } from "next";
import "./globals.css";
import Navigation from "./components/Navigation/Navigation";
import localFont from "next/font/local";
import styles from "./layout.module.scss";
import Footer from "./components/Footer/Footer";
import Cursor from "./components/Cursor/Cursor";
import PageTransition from "./components/PageTransition/PageTransition";

const twkEverett = localFont({
  src: [
    {
      path: "../public/fonts/everett/TWKEverett-UltralightItalic.woff2",
      weight: "200",
      style: "italic",
    },
    {
      path: "../public/fonts/everett/TWKEverett-Ultralight.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "../public/fonts/everett/TWKEverett-ThinItalic.woff2",
      weight: "100",
      style: "italic",
    },
    {
      path: "../public/fonts/everett/TWKEverett-Thin.woff2",
      weight: "100",
      style: "normal",
    },
    {
      path: "../public/fonts/everett/TWKEverett-MediumItalic.woff2",
      weight: "500",
      style: "italic",
    },
    {
      path: "../public/fonts/everett/TWKEverett-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/everett/TWKEverett-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/everett/TWKEverett-LightItalic.woff2",
      weight: "300",
      style: "italic",
    },
    {
      path: "../public/fonts/everett/TWKEverett-RegularItalic.woff2",
      weight: "normal",
      style: "italic",
    },
    {
      path: "../public/fonts/everett/TWKEverett-Super.woff2",
      weight: "900",
      style: "normal",
    },
    {
      path: "../public/fonts/everett/TWKEverett-SuperItalic.woff2",
      weight: "900",
      style: "italic",
    },
    // {
    //   path: "../public/fonts/everett/TWKEverett-Regular.woff2",
    //   weight: "normal",
    //   style: "normal",
    // },
    {
      path: "../public/fonts/everett/TWKEverett-Extrabold.woff2",
      weight: "bold",
      style: "normal",
    },
    {
      path: "../public/fonts/everett/TWKEverett-Bold.woff2",
      weight: "bold",
      style: "normal",
    },
    {
      path: "../public/fonts/everett/TWKEverett-Hairline.woff2",
      weight: "100",
      style: "normal",
    },
    {
      path: "../public/fonts/everett/TWKEverett-Black.woff2",
      weight: "900",
      style: "normal",
    },
    {
      path: "../public/fonts/everett/TWKEverett-BookItalic.woff2",
      weight: "500",
      style: "italic",
    },
    {
      path: "../public/fonts/everett/TWKEverett-ExtraboldItalic.woff2",
      weight: "bold",
      style: "italic",
    },
    {
      path: "../public/fonts/everett/TWKEverett-Book.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/everett/TWKEverett-BoldItalic.woff2",
      weight: "bold",
      style: "italic",
    },
    {
      path: "../public/fonts/everett/TWKEverett-BlackItalic.woff2",
      weight: "100",
      style: "italic",
    },
    {
      path: "../public/fonts/everett/TWKEverett-HairlineItalic.woff2",
      weight: "100",
      style: "italic",
    },
  ],
  variable: "--font-twk-everett",
});

const sohneMono = localFont({
  src: [
    {
      path: "../public/fonts/sohne/SohneMono-Kraftig.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/sohne/SohneMono-Leicht.woff2",
      weight: "300",
      style: "normal",
    },
  ],
  variable: "--font-sohne-mono",
});

export const metadata: Metadata = {
  title: "Evoke",
  description: "Creative agency",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${twkEverett.className} ${sohneMono.variable}`}>
        <PageTransition />
        <Navigation />
        <div className={styles.content}>{children}</div>
        <Footer />
        <Cursor />
      </body>
    </html>
  );
}
