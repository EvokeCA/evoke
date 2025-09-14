"use client";
import { motion, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import HamburgerMenuButton from "../HamburgerMenuButton/HamburgerMenuButton";
import MobileMenu from "../MobileMenu/MobileMenu";
import RevealText from "../RevealText/RevealText";
import TransitionLink from "../TransitionLink/TransitionLink";
import Logo from "./components/Logo/Logo";
import styles from "./Navigation.module.scss";

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [, setScreenWidth] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (value) => {
      setScrolled(value > 200);
    });

    return () => unsubscribe();
  }, [scrollY]);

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
    <>
      <div className={styles.root}>
        <div className={styles.inner}>
          <TransitionLink href="/">
            <motion.div
              className={styles.logo}
              variants={{
                big: {
                  width: isMobile ? 200 : 414,
                  transition: {
                    ease: "circInOut",
                  },
                },
                small: {
                  width: isMobile ? 140 : 200,
                  transition: {
                    ease: "circInOut",
                  },
                },
              }}
              animate={scrolled ? "small" : "big"}
            >
              <Logo />
            </motion.div>
          </TransitionLink>
          <div className={styles.menu}>
            <TransitionLink href={"/about"}>
              <RevealText>About</RevealText>
            </TransitionLink>
            <TransitionLink href={"/services"}>
              <RevealText>Services</RevealText>
            </TransitionLink>
            <TransitionLink href={"/contact"}>
              <RevealText>Contact</RevealText>
            </TransitionLink>
          </div>
          <div className={styles.mobileMenu}>
            <HamburgerMenuButton open={open} setOpen={setOpen} />
          </div>
        </div>
      </div>
      <MobileMenu open={open} setOpen={setOpen} />
    </>
  );
}
