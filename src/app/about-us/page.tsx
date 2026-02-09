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
            width={100}
            height={200}
            src={"https://trubeautykey.com/images/key.png"}
            alt="Logo-key"
          />
          <span>TruBeauty Key</span>
        </h1>
        <p className={styles.intro}>
          <span>TruBeauty Key</span> Because we believe true beauty begins with
          being yourself.
        </p>
        <p className={styles.intro}>
          At <span>TruBeauty Key</span>, our mission is to bring each client a
          beauty that is natural, authentic, and lasting. Beauty is not about
          becoming someone else, but about Be Your True Self — still you, just
          more radiant, confident, and deeply in love with who you are.
        </p>
        <p className={styles.intro}>
          We believe every woman holds her own unique key — the key to unlocking
          healthy, youthful skin and a glow that shines from within.
        </p>
        <p className={styles.intro}>
          <span>TruBeauty Key</span> is built on truthfulness — truthful to
          ourselves and to every client. Each treatment is delivered with
          professionalism and care, where safety and natural results come first.
        </p>
        <p className={styles.intro}>
          We don’t follow artificial trends or exaggerated transformations.
          Instead, TruBeauty Key walks with you on a journey of nurturing
          healthy skin, balanced beauty, and lasting confidence.
        </p>
        <p className={styles.intro}>
          <span>TruBeauty Key</span> – Unlock the Glow Within. <br /> Reveal
          your natural beauty, gently and honestly.
        </p>
      </div>
      <Chat />
      <Footer />
    </div>
  );
}
