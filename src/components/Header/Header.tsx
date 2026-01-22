import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>TruBeauty Key Spa</div>
        <nav className={styles.nav}>
          <a href="/">Home</a>
          <a href="/services" className={styles.serviceItem}>
            <div className={styles.serviceTitle}>Services</div>
            <div className={styles.serviceList}>
              {services.map((service) => (
                <li key={service} className={styles.serviceProduct}>
                  {service}
                </li>
              ))}
            </div>
          </a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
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
