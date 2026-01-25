import { useState, useRef, useEffect } from "react";
import styles from "./Header.module.css";
import ModalServices from "../ModalServices";
import Lottie, { LottieRefCurrentProps } from "lottie-react";
import menuAnimation from "../../animations/menuAnimation.json";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(true);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setIsMobile(window.innerWidth <= 768);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && servicesMenuOpen) {
        setServicesMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [servicesMenuOpen]);

  const lottieRef = useRef<LottieRefCurrentProps>(null);

  const toggleMenu = () => {
    if (isMobile === false) return;
    const lottie = lottieRef.current;
    if (!lottie) return;

    setIsMenuOpen((prev) => {
      if (lottie) {
        if (!prev) {
          lottie.setSpeed(1.8);
          lottie.playSegments([0, 120], true);
        } else {
          lottie.setSpeed(1.8);
          lottie.playSegments([120, 240], true);
        }
      }
      return !prev;
    });
  };

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMenuOpen &&
        navRef.current &&
        !navRef.current.contains(event.target as Node)
      ) {
        toggleMenu();
      }
    };
    const handleScrollToClose = () => {
      if (isMenuOpen) {
        toggleMenu();
      }
    };

    window.addEventListener("scroll", handleScrollToClose);
    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
      window.removeEventListener("scroll", handleScrollToClose);
    };
  }, [isMenuOpen]);

  return (
    <header className={styles.header}>
      <ModalServices
        isOpen={servicesMenuOpen}
        onClose={() => setServicesMenuOpen(false)}
        isMobile={isMobile}
      />
      <div className={styles.logo}>TruBeauty Key Spa</div>
      <nav
        ref={navRef}
        className={styles.nav}
        style={{ width: !isMenuOpen && isMobile ? "0%" : "60%" }}
      >
        <a href="/">
          <div className={styles.navLink}>
            <div>Home</div>
          </div>
          <div className={styles.navLinkClone}>
            <div>Home</div>
          </div>
          <div className={styles.linkPlusSymbol}>{plusSymbolStyle}</div>
        </a>
        <a
          className={styles.serviceItem}
          onClick={() => {
            setServicesMenuOpen(true);
          }}
        >
          <div className={styles.navLink}>
            <div>Our Services</div>
          </div>
          <div className={styles.navLinkClone}>
            <div>Our Services</div>
          </div>
          <div className={styles.linkPlusSymbol}>{plusSymbolStyle}</div>
        </a>
        <a href="/about-us">
          <div className={styles.navLink}>
            <div>About Us</div>
          </div>
          <div className={styles.navLinkClone}>
            <div>About Us</div>
          </div>
          <div className={styles.linkPlusSymbol}>{plusSymbolStyle}</div>
        </a>
        <a href="/contact-us">
          <div className={styles.navLink}>
            <div>Contact Us</div>
          </div>
          <div className={styles.navLinkClone}>
            <div>Contact Us</div>
          </div>
          <div className={styles.linkPlusSymbol}>{plusSymbolStyle}</div>
        </a>
        <div className={styles.bookButton}>Book Now</div>
      </nav>
      <button className={styles.menuButton} onClick={toggleMenu}>
        <div>Menu</div>
        <Lottie
          lottieRef={lottieRef}
          autoplay={false}
          loop={false}
          animationData={menuAnimation}
        />
      </button>
    </header>
  );
}

const plusSymbolStyle = (
  <svg
    width="10px"
    height="10px"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    stroke="#ffffff"
  >
    <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
    <g
      id="SVGRepo_tracerCarrier"
      stroke-linecap="round"
      stroke-linejoin="round"
    ></g>
    <g id="SVGRepo_iconCarrier">
      <path
        d="M4 12H20M12 4V20"
        stroke="#ffffff"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      ></path>
    </g>
  </svg>
);
