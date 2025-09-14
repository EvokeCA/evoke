"use client";
import { useEffect, useRef } from "react";
import styles from "./HeroVideo.module.scss";

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.playsInline = true;
      video.autoplay = true;
      video.play().catch((err) => {
        console.warn("Autoplay failed in Safari:", err);
      });
    }
  }, []);
  return (
    <video
      ref={videoRef}
      src="/assets/home/video.mp4"
      poster="/assets/home/video-placeholder.jpg"
      className={styles.heroVideo}
      autoPlay
      muted
      playsInline
    />
  );
}
