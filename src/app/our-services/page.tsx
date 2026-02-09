"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

import styles from "./page.module.css";
import Header from "@/components/Header";
import Chat from "@/components/Chat";
import Footer from "@/components/Footer";

const initStyleNav = {
  backgroundColor: "transparent",
  color: "#ffffff",
  scale: 1,
  filter: "brightness(0.3)",
};

export default function OurServicesPage() {
  const [styleNav, setStyleNav] = useState(initStyleNav);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentRef = mainRef.current;

    const handleScroll = () => {
      console.log("scrolling");
      if (!currentRef) return;
      const scrollTop = currentRef.scrollTop;
      if (scrollTop && scrollTop > 5) {
        setStyleNav((prev) => ({
          ...prev,
          backgroundColor: "#a75057",
          scale: 1.05,
          color: "#ffffff",
          filter: "brightness(0.5)",
        }));
      } else {
        setStyleNav(initStyleNav);
      }
    };
    if (currentRef) {
      currentRef.addEventListener("scroll", handleScroll);
    }

    return () => {
      if (currentRef) currentRef.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className={styles.body} ref={mainRef}>
      <header className={styles.header}>
        <Header
          color={styleNav.color}
          backgroundColor={styleNav.backgroundColor}
        />
      </header>
      <main className={styles.container}>
        <div className={styles.BannerContainer}>
          <Image
            src="https://trubeautykey.com/images/pic6.jpg"
            alt="bannerImage"
            width={1080}
            height={720}
            loading="lazy"
            className={styles.bannerImage}
            style={{ scale: styleNav.scale, filter: styleNav.filter }}
          />
          <div
            className={styles.HeaderContentContainer}
            style={{ color: styleNav.color }}
          >
            <h1>Services</h1>
            <p>
              At TruBeauty Key, we focus on natural beauty and healthy results
              from the inside out. Every treatment is delivered with
              professional expertise, gentle techniques, and attentive,
              thoughtful care, so you always feel comfortable and confident.
            </p>
          </div>
        </div>

        <section className={styles.ServicesSection}>
          <div className={styles.serviceIntro}>
            <h2 className={styles.serviceIntroTitle}>
              <span>Our</span>
              <span> Services</span>
            </h2>
            <ul className={styles.serviceListContainer}>
              <li>
                Skin Rejuvenation – improve skin health, texture & natural glow
              </li>
              <li>Mole, skin tags, wrinkle treatments</li>
              <li>Diode Laser Hair Removal</li>
              <li>Non-Surgical Facelift</li>
              <li>Scar Treatments</li>
              <li>Tattoos Removal</li>
              <li>Lips Rejuvenation</li>
              <li>Liposonix Body Contouring</li>
              <li>Chemical Peels</li>
              <li>Hyperpigmentation / Pigmentation Treatments</li>
              <li>LED Light Therapy</li>
              <li>Brightening Intimate Areas</li>
              <Image
                src="https://trubeautykey.com/images/yellow_pen_backgroundzz.png"
                alt="Brightening Intimate Areas"
                width={800}
                height={550}
                className={styles.serviceListBackgroundImage}
              />
            </ul>
          </div>
        </section>

        <section className={styles.AllServicesSection}>
          {allServices.map((service, index) => (
            <div key={index} className={styles.serviceCard}>
              <div className={styles.serviceCardImageContainer}>
                <Image
                  src={service.image_url}
                  alt={service.title}
                  width={300}
                  height={200}
                  className={styles.serviceCardImage}
                />
              </div>
              <h3 className={styles.serviceCardTitle}>{service.title}</h3>
            </div>
          ))}
        </section>
        <section className={styles.ServiceCommitmentSection}>
          <ul>
            <li>✔️ Natural-looking, balanced results</li>
            <li>✔️ Beauty that looks healthy—not overdone</li>
            <li>✔️ Careful, attentive, and considerate service</li>
            <li>✔️ Personalized treatments with honesty and integrity</li>
          </ul>
          <h2>Our Commitment to You</h2>
          <Image
            src="https://trubeautykey.com/images/yellow_banner.png"
            alt="Our Commitment to You"
            width={900}
            height={500}
          />
        </section>
        <Footer />
      </main>
      <Chat />
    </div>
  );
}

const allServices = [
  {
    title: "Brightening Intimate Areas",
    image_url: "https://trubeautykey.com/images/BrighteningIntimateAreas.jpg",
  },
  {
    title: "Chemical Peels/ Microneedling",
    image_url: "https://trubeautykey.com/images/ChemicalPeelsMicroneedling.jpg",
  },
  {
    title: "Diode Hair Laser Removal",
    image_url: "https://trubeautykey.com/images/DiodeHairLaserRemoval.jpg",
  },
  {
    title: "Hifu Facelift",
    image_url: "https://trubeautykey.com/images/HifuFacelift.jpg",
  },
  {
    title: "LED Light Therapy",
    image_url: "https://trubeautykey.com/images/LEDLightTherapy.jpg",
  },
  {
    title: "Lips Rejuvenation",
    image_url: "https://trubeautykey.com/images/LipsRejuvenation.jpg",
  },
  {
    title: "Moles Skin Tags Removal",
    image_url: "https://trubeautykey.com/images/MolesSkinTagsRemoval.jpg",
  },
  {
    title: "Scars Treatment",
    image_url: "https://trubeautykey.com/images/ScarsTreatment.jpg",
  },
  {
    title: "Skin Rejuvenation",
    image_url: "https://trubeautykey.com/images/SkinRejuvenation.jpg",
  },
  {
    title: "Liposonix Body Contouring",
    image_url: "https://trubeautykey.com/images/liposonixBodyContouring.jpg",
  },
  {
    title: "Hyperpigmentation/Pigmentation Treatments.",
    image_url: "https://trubeautykey.com/images/hyperpigmentationPigmentationTreatments.jpg",
  },
  {
    title: "Tattoos Removal",
    image_url: "https://trubeautykey.com/images/tattoosRemoval.jpg",
  },
];
