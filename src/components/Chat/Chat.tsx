import { useState } from "react";
import styles from "./Chat.module.css";
import { instagramIcon, facebookIcon } from "./icon";

const Chat = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={styles.chatContainer}>
      <div
        className={styles.chatMenu}
        style={isOpen ? { display: "block" } : { display: "none" }}
      >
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
