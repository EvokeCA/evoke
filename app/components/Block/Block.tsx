"use client";
import Image from "next/image";
import styles from "./Block.module.scss";
import { motion } from "motion/react";
import { CSSProperties, useEffect, useState } from "react";
import Link from "next/link";
import Button from "../Button/Button";

type Props = {
  title: string;
  image: string;
  descriptionTitle: string;
  descriptionText: string;
  descriptionPosition: "topLeft" | "topRight" | "bottomLeft" | "bottomRight";
  href: string;
  tint: CSSProperties["color"];
};

const popupPositions = {
  topLeft: {
    top: -150,
    left: "calc(150px - 100%)",
  },
  topRight: {
    top: -150,
    left: "calc(100% - 150px)",
  },
  bottomLeft: {
    top: 150,
    left: "calc(150px - 100%)",
  },
  bottomRight: {
    top: 150,
    left: "calc(100% - 150px)",
  },
  mobile: {
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
};

export default function Block({
  title,
  image,
  descriptionTitle = "",
  descriptionText = "",
  descriptionPosition = "topRight",
  href,
  tint = "#797D62",
}: Props) {
  const [showDescription, setShowDescription] = useState(false);
  const [, setScreenWidth] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (window.innerWidth < 1024) {
      setIsMobile(true);
    } else {
      setIsMobile(false);
    }

    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsMobile(true);
      } else {
        setIsMobile(false);
      }
      setScreenWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <motion.div
      className={styles.block}
      whileHover="hover"
      initial="initial"
      onClick={() => setShowDescription(!showDescription)}
      onMouseLeave={() => setShowDescription(false)}
      whileInView={isMobile ? "hover" : "initial"}
      viewport={{ amount: 0.5 }}
    >
      <div className={styles.content}>
        <p>{title}</p>
      </div>
      <motion.div
        className={styles.imageWrapper}
        style={{ "--tint": tint } as CSSProperties}
        variants={{
          initial: { clipPath: "circle(0% at 50% 50%)" },
          hover: {
            clipPath: "circle(100% at 50% 50%)",
          },
        }}
      >
        <Image src={image} alt={title} width={640} height={640} />
      </motion.div>
      <motion.div
        className={styles.popup}
        variants={{
          initial: { x: 0, y: 0, opacity: 0, scale: 0.1 },
          clicked: {
            ...popupPositions[isMobile ? "mobile" : descriptionPosition],
            opacity: 1,
            scale: 1,
            transition: {
              type: "spring",
              stiffness: 300,
              damping: 20,
              bounce: 1,
            },
          },
        }}
        animate={showDescription ? "clicked" : "initial"}
      >
        <div className={styles.popupInner}>
          <h5 className={styles.popupTitle}>{descriptionTitle}</h5>
          <p className={styles.popupText}>{descriptionText}</p>
          <Link href={href} className={styles.readMoreBtn}>
            <Button>Read more</Button>
          </Link>
        </div>
      </motion.div>
      <div>
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="27"
          fill="none"
          className={styles.openBtn}
          variants={{
            initial: { rotate: 0 },
            showDescription: { rotate: 135 },
          }}
          animate={showDescription ? "showDescription" : "initial"}
        >
          <path
            fill="#fff"
            d="M12.4 27V14.85H.45V12.2H12.4V.4h2.75v11.8h11.9v2.65h-11.9V27H12.4Z"
          />
        </motion.svg>
      </div>
    </motion.div>
  );
}
