import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>TruBeauty Key Spa</div>
        <nav className={styles.nav}>
          <a href="/">
            <div className={styles.navLink}>
              <div>Home</div>
            </div>
            <div className={styles.navLinkClone}>
              <div>Home</div>
            </div>
            <div className={styles.linkPlusSymbol}>{plusSymbolStyle}</div>
          </a>
          <a href="/services" className={styles.serviceItem}>
            <div className={styles.navLink}>
              <div>Services</div>
            </div>
            <div className={styles.navLinkClone}>
              <div>Services</div>
            </div>
            <div className={styles.linkPlusSymbol}>{plusSymbolStyle}</div>
            <div className={styles.serviceList}>
              {services.map((service) => (
                <li key={service} className={styles.serviceProduct}>
                  {service}
                </li>
              ))}
            </div>
          </a>
          <a href="/about">
            <div className={styles.navLink}>
              <div>About</div>
            </div>
            <div className={styles.navLinkClone}>
              <div>About</div>
            </div>
            <div className={styles.linkPlusSymbol}>{plusSymbolStyle}</div>
          </a>
          <a href="/contact">
            <div className={styles.navLink}>
              <div>Contact</div>
            </div>
            <div className={styles.navLinkClone}>
              <div>Contact</div>
            </div>
            <div className={styles.linkPlusSymbol}>{plusSymbolStyle}</div>
          </a>
          <div className={styles.bookButton}>Book Now</div>
        </nav>
      </div>
    </header>
  );
}

const services = [
  "Nano Plasma",
  "Freckles Removal",
  "Moles Removal",
  "Skin Tags Removal",
  "Tattoo Removal",
  "Laser Hair Removal",
  "Facelift",
  "Liposonix",
  "Scar Treatments",
  "Chemical Peels",
  "Hyperpigmentation Treatment",
  "Pigmentation Treatment",
  "Brightening Intimate Areas",
  "Skin Rejuvenation",
  "Lips Rejuvenation",
];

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
