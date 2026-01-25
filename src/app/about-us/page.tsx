"use client";

import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Chat from "@/components/Chat";
import styles from "./page.module.css";

export default function AboutUs() {
  return (
    <div className={styles.body}>
      <Header />
      <div className={styles.line}></div>
      <div className={styles.container}>
        <h1>
          <Image
            width={200}
            height={300}
            src={"https://trubeautykey.com/images/key.png"}
            alt="Logo-key"
          />
          About <span>TruBeauty Key</span>
        </h1>
        <p className={styles.intro}>
          Located in San Jose, CA 95122, <span>TruBeauty Key</span> is a modern
          spa dedicated to unlocking your natural beauty through advanced,
          non-invasive aesthetic treatments. We offer a peaceful, welcoming
          space where self-care, confidence, and visible results come together.
        </p>
        <p className={styles.intro}>
          At <span>TruBeauty Key</span>, we specialize in a wide range of skin
          and body treatments, including Nano Plasma, Freckles Removal, Moles
          Removal, Skin Tags Removal, Tattoo Removal, Laser Hair Removal,
          Facelift treatments, Liposonix, Scar Treatments, Chemical Peels,
          Hyperpigmentation and Pigmentation Treatments, Brightening Intimate
          Areas, Skin Rejuvenation, and Lips Rejuvenation. Each service is
          thoughtfully designed to address individual concerns while maintaining
          the highest standards of comfort and care.
        </p>
        <p className={styles.intro}>
          Our experienced professionals take a personalized approach, using
          modern technology and proven techniques to deliver safe, effective
          results tailored to each client’s needs. Whether you are seeking
          rejuvenation, correction, or long-term skin care solutions, TruBeauty
          Key is here to support your beauty journey.
        </p>
        <p className={styles.intro}>
          We are proud to serve the San Jose community and look forward to
          helping you look and feel your best.
        </p>
      </div>
      <Chat />
      <Footer />
    </div>
  );
}
