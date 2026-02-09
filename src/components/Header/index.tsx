import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import styles from "./Header.module.css";
import Lottie, { LottieRefCurrentProps } from "lottie-react";
import menuAnimation from "../../animations/menuAnimation.json";

let preventMobileInitWidth = false;

interface HeaderProps {
  backgroundColor?: string;
  color?: string;
}

export default function Header({ backgroundColor, color }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const checkMobile = window.innerWidth <= 768;
    if (checkMobile && !preventMobileInitWidth) {
      preventMobileInitWidth = true;
    }
    setIsMobile(checkMobile);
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

  const toggleMenu = useCallback(() => {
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
  }, [isMobile]);

  const closeMenu = useCallback(() => {
    if (!isMobile) return;
    const lottie = lottieRef.current;
    if (lottie) {
      lottie.setSpeed(1.8);
      lottie.playSegments([120, 240], true);
    }
    setIsMenuOpen(false);
  }, [isMobile]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const nav = navRef.current;
    if (!nav) return;

    let touchStartY = 0;

    const handleClickOutside = (event: MouseEvent) => {
      if (isMenuOpen && nav && !nav.contains(event.target as Node)) closeMenu();
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const handleTouchMove = (e: TouchEvent) => {
      const touchCurrentY = e.touches[0].clientY;
      const deltaY = Math.abs(touchCurrentY - touchStartY);
      if (deltaY > 10) closeMenu();
    };

    document.addEventListener("touchstart", handleTouchStart, {
      passive: true,
    });
    document.addEventListener("touchmove", handleTouchMove, { passive: true });

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchstart", handleTouchStart);
    };
  }, [isMenuOpen, closeMenu]);

  const styleNav: React.CSSProperties =
    (isMobile && {
      transform:
        preventMobileInitWidth && isMenuOpen
          ? "translateX(0px)"
          : "translateX(200px)",
    }) ||
    {};

  const plusSymbolStyle = (
    <svg
      width="10px"
      height="10px"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      stroke={color}
    >
      <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
      <g
        id="SVGRepo_tracerCarrier"
        strokeLinecap="round"
        strokeLinejoin="round"
      ></g>
      <g id="SVGRepo_iconCarrier">
        <path
          d="M4 12H20M12 4V20"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
      </g>
    </svg>
  );

  const handleButtonBookingNow = () => {
    const bookingForm = document.getElementById("booking_form");
    if (bookingForm) {
      bookingForm.scrollIntoView({ behavior: "smooth" });
      closeMenu();
      return;
    } else {
      window.location.href = "/contact-us/";
    }
  };

  return (
    <header className={styles.header} style={{ backgroundColor, color }}>
      <a className={styles.logo} href="/">
        <Image
          src="https://trubeautykey.com/images/logo_banner_white.png"
          alt="TruBeauty Key"
          width={200}
          height={55}
          loading="eager"
        />
      </a>
      <nav ref={navRef} className={styles.nav} style={{ ...styleNav }}>
        <a href="/" style={{ color }}>
          <div className={styles.navLink}>
            <div>Home</div>
          </div>
          <div className={styles.navLinkClone} style={{ color }}>
            <div>Home</div>
          </div>
          <div className={styles.linkPlusSymbol}>{plusSymbolStyle}</div>
        </a>
        <a
          className={styles.serviceItem}
          onClick={() => {
            setServicesMenuOpen(true);
          }}
          style={{ color }}
          href="/our-services"
        >
          <div className={styles.navLink}>
            <div>Our Services</div>
          </div>
          <div className={styles.navLinkClone} style={{ color }}>
            <div>Our Services</div>
          </div>
          <div className={styles.linkPlusSymbol}>{plusSymbolStyle}</div>
        </a>
        <a href="/about-us" style={{ color }}>
          <div className={styles.navLink}>
            <div>About Us</div>
          </div>
          <div className={styles.navLinkClone} style={{ color }}>
            <div>About Us</div>
          </div>
          <div className={styles.linkPlusSymbol}>{plusSymbolStyle}</div>
        </a>
        <a href="/contact-us" style={{ color }}>
          <div className={styles.navLink}>
            <div>Contact Us</div>
          </div>
          <div className={styles.navLinkClone} style={{ color }}>
            <div>Contact Us</div>
          </div>
          <div className={styles.linkPlusSymbol}>{plusSymbolStyle}</div>
        </a>
        <div
          className={styles.bookButton}
          style={{ border: `2px solid ${color}` }}
          onClick={handleButtonBookingNow}
        >
          Book Now
        </div>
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
