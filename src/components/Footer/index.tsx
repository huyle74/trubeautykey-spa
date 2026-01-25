import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div>
          <h3>TruBeauty Key</h3>
          <p>Your premium spa and beauty destination</p>
        </div>
        <div style={{ marginTop: "1rem" }}>
          <h4>Where Beauty awaits</h4>
          <p>Email: trubeautykey@gmail.com</p>
          <p>
            Phone: <a href="tel:+14083485603">(+1) 408-348-5603</a>
          </p>
          <a
            href="https://maps.app.goo.gl/kcXjyKE21gHC5Dyc7"
            target="_blank"
            rel="noopener noreferrer"
          >
            Address: San Jose, CA 95122
          </a>
        </div>
        <p className={styles.copyright}>
          &copy; {new Date().getFullYear()} TruBeauty Key Spa. All rights
          reserved.
        </p>
      </div>
      <div className={styles.title}>TruBeauty Key</div>
    </footer>
  );
}
