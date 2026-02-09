import { useState, useRef, useEffect } from "react";
import styles from "./Chat.module.css";
import Lottie, { LottieRefCurrentProps } from "lottie-react";
import instagram from "../../animations/instagram.json";
import facebook from "../../animations/facebook.json";
import phone from "../../animations/phone.json";

const Chat = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const chatButtonRef = useRef<HTMLDivElement>(null);
  const InstagramLottieRef = useRef<LottieRefCurrentProps>(null);
  const FaceBookLottieRef = useRef<LottieRefCurrentProps>(null);
  const PhoneLottieRef = useRef<LottieRefCurrentProps>(null);

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      InstagramLottieRef.current?.play();
      FaceBookLottieRef.current?.play();
      PhoneLottieRef.current?.play();
    } else {
      PhoneLottieRef.current?.stop();
      InstagramLottieRef.current?.stop();
      FaceBookLottieRef.current?.stop();
    }
  };

  const handleMouseEnter = () => {
    setIsOpen(true);
    InstagramLottieRef.current?.play();
    FaceBookLottieRef.current?.play();
    PhoneLottieRef.current?.play();
  };

  const handleMouseLeave = () => {
    setIsOpen(false);
    InstagramLottieRef.current?.stop();
    FaceBookLottieRef.current?.stop();
    PhoneLottieRef.current?.stop();
  };

  useEffect(() => {
    const handleScrollToClose = () => {
      if (isOpen) setIsOpen(false);
    };
    window.addEventListener("touchmove", handleScrollToClose, {
      passive: true,
    });
    return () => window.removeEventListener("touchmove", handleScrollToClose);
  }, [isOpen]);

  const handleClickOutside = (event: MouseEvent) => {
    const target = event.target as Node;
    const chatContainer = chatButtonRef.current;
    if (chatContainer && !chatContainer.contains(target as Node) && isOpen) {
      setIsOpen(false);
      PhoneLottieRef.current?.stop();
      InstagramLottieRef.current?.stop();
      FaceBookLottieRef.current?.stop();
    }
  };

  useEffect(() => {
    const chatContainer = chatButtonRef.current;

    if (chatContainer) {
      if (isMobile) {
        document.addEventListener("click", handleClickOutside);
      } else {
        chatContainer.addEventListener("mouseenter", handleMouseEnter);
        chatContainer.addEventListener("mouseleave", handleMouseLeave);
      }
    }

    return () => {
      if (chatContainer) {
        chatContainer.removeEventListener("mouseenter", handleMouseEnter);
        chatContainer.removeEventListener("mouseleave", handleMouseLeave);
      }
      if (isMobile) {
        document.removeEventListener("click", handleClickOutside);
      }
    };
  }, [isOpen]);

  useEffect(() => {
    setIsMobile(window.innerWidth <= 768);
  }, []);

  const chatBoxStyles = isOpen
    ? { height: "180px", width: "180px", opacity: 1 }
    : { height: "0px", width: "0px", opacity: 0 };

  return (
    <div className={styles.chatContainer} ref={chatButtonRef}>
      <div className={styles.chatMenu} style={chatBoxStyles}>
        <a
          href="https://www.instagram.com/trubeautykey/"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.chatOption}
          aria-label="Contact us on Instagram"
        >
          <Lottie
            animationData={instagram}
            style={{ width: 100, height: 100 }}
            lottieRef={InstagramLottieRef}
            loop={false}
            autoplay={false}
          />
        </a>
        <a
          href="tel:+14083485603"
          rel="noopener noreferrer"
          className={styles.chatOption}
          aria-label="Contact us on via Phone"
        >
          <Lottie
            animationData={phone}
            style={{ width: 90, height: 90 }}
            lottieRef={PhoneLottieRef}
            loop={false}
            className={styles.phoneLottie}
            autoplay={false}
          />
        </a>
        <a
          href="https://www.facebook.com/people/TruBeauty-Key/61567611012942/"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.chatOption}
          aria-label="Contact us on Facebook"
        >
          <Lottie
            animationData={facebook}
            style={{ width: 75, height: 75 }}
            lottieRef={FaceBookLottieRef}
            loop={false}
            autoplay={false}
          />
        </a>
      </div>

      <button
        onClick={toggleChat}
        className={styles.chatButton}
        aria-label="Toggle chat menu"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={styles.icon}
        >
          {isOpen ? (
            <>
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </>
          ) : (
            <>
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </>
          )}
        </svg>
      </button>
    </div>
  );
};

export default Chat;
