import { useState, useRef, useEffect } from "react";
import styles from "./Chat.module.css";
import { instagramIcon, facebookIcon, phoneIcon } from "./icon";

const Chat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const chatButtonRef = useRef<HTMLDivElement>(null);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleMouseEnter = () => {
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    setIsOpen(false);
  };

  const handleClickOutside = (event: MouseEvent) => {
    const target = event.target as Node;
    const chatContainer = chatButtonRef.current;
    console.log("Hover outside chat:", target, chatContainer);
    if (chatContainer && !chatContainer.contains(target) && isOpen) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    const chatContainer = chatButtonRef.current;

    if (chatContainer) {
      chatContainer.addEventListener("mouseenter", handleMouseEnter);
      chatContainer.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      if (chatContainer) {
        chatContainer.removeEventListener("mouseenter", handleMouseEnter);
        chatContainer.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, []);

  const chatBoxStyles = isOpen
    ? { height: "130px", width: "130px" }
    : { height: 0, width: 0 };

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
          {instagramIcon}
        </a>
        <a
          href="tel:+14083485603"
          rel="noopener noreferrer"
          className={styles.chatOption}
          aria-label="Contact us on via Phone"
        >
          {phoneIcon}
        </a>
        <a
          href="https://www.facebook.com/people/TruBeauty-Key/61567611012942/"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.chatOption}
          aria-label="Contact us on Facebook"
        >
          {facebookIcon}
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
