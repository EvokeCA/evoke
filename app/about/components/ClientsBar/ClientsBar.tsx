"use client";
import { animate, motion, useMotionValue } from "motion/react";
import { useEffect } from "react";
import useMeasure from "react-use-measure";
import styles from "./ClientsBar.module.scss";
import AustralianSwiss from "./clients/AustralianSwiss";
import CamproLibre from "./clients/CampoLibre";
import FireSystems from "./clients/FireSystems";
import GoPro from "./clients/GoPro";
import GroceryManagement from "./clients/GroceryManagement";
import Klarx from "./clients/Klarx";
import MediaFusion from "./clients/MediaFusion";
import Torvac from "./clients/Torvac";

const logos = [
  <AustralianSwiss key={1} />,
  <CamproLibre key={2} />,
  <FireSystems key={3} />,
  <GoPro key={4} />,
  <GroceryManagement key={5} />,
  <Klarx key={6} />,
  <MediaFusion key={7} />,
  <Torvac key={8} />,
];

export default function ClientsBar() {
  const [ref, { width }] = useMeasure();
  const [logosRef, { width: logosWidth }] = useMeasure();

  const xTranslation = useMotionValue(0);

  useEffect(() => {
    const finalPosition = -(logosWidth / 2) - 40;

    const controls = animate(xTranslation, [0, finalPosition], {
      ease: "linear",
      duration: 20,
      repeat: Infinity,
      repeatType: "loop",
      repeatDelay: 0,
    });

    return controls.stop;
  }, [xTranslation, width, logosWidth]);

  return (
    <div className={styles.root}>
      <div className={styles.header}>Trusted By</div>
      <motion.div className={styles.bar} ref={ref} style={{ x: xTranslation }}>
        <motion.div ref={logosRef} className={styles.logos}>
          {[...logos, ...logos].map((logo, index) => {
            return (
              <div key={index} className={styles.logo}>
                {logo}
              </div>
            );
          })}
        </motion.div>
      </motion.div>
    </div>
  );
}
