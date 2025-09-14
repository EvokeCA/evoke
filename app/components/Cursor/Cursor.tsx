"use client";
import { useEffect, useState } from "react";
import styles from "./Cursor.module.scss";

export default function Cursor() {
  const [, setScreenWidth] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const cursor = document.getElementById("cursor");

    document.addEventListener("mousemove", (e) => {
      if (cursor && window.innerWidth > 1024) {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
      }
    });

    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleResize);
    };
  }, []);

  return (
    <div id="cursor" className={styles.cursor}>
      <svg fill="none" viewBox="0 0 237 237" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M236.94 226.2 25.74 15h150.9V0H0l.14 176.51 15-.02-.12-151L226.33 236.8l10.61-10.6Z"
          fill="#F5F5F5"
        />
      </svg>
    </div>
  );
}
