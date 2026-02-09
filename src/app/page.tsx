"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Chat from "@/components/Chat";
import styles from "./page.module.css";
import BookingForm from "@/components/BookingForm";

const initStyleNav = {
  backgroundColor: "transparent",
  color: "#ffffff",
  scale: 1,
  filter: "brightness(0.3)",
};

export default function Home() {
  const [styleNav, setStyleNav] = useState(initStyleNav);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentRef = mainRef.current;

    const handleScroll = () => {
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
    <div className={styles.pageContainer} ref={mainRef}>
      <div className={styles.headerContainer}>
        <Header
          color={styleNav.color}
          backgroundColor={styleNav.backgroundColor}
        />
      </div>

      <main className={styles.main}>
        <div className={styles.container}>
          <div
            className={styles.BannerContainer}
            style={{ color: styleNav.color }}
          >
            <Image
              src="https://trubeautykey.com/images/pic2.jpg"
              alt="banner"
              width={1080}
              height={720}
              loading="lazy"
              className={styles.bannerImage}
              style={{ scale: styleNav.scale, filter: styleNav.filter }}
            />
            <div className={styles.bannerTextContainer}>
              <h1 className={styles.bannerText}>
                - <em>TruBeauty Key</em> -
              </h1>
              <h1>
                Because we believe <em>true beauty</em> begins with{" "}
                <em>being yourself</em>
              </h1>
            </div>
            <p>
              A peaceful, welcoming space where self-care, confidence, and
              visible results come together
            </p>
          </div>
        </div>
        <div className={styles.infoContainer}>
          <div>
            <h2>
              <em>TruBeauty Key</em> is a sanctuary where relaxation meets{" "}
              <em>rejuvenation</em>.
            </h2>
            <p>
              At TruBeauty Key, we believe that true beauty begins with being
              yourself. Our mission is to provide a peaceful and welcoming space
              where self-care, confidence, and visible results come together.
            </p>
          </div>
          <div className={styles.info}>
            <div className={styles.firstInfo}>
              <h2>
                Immerse yourself in <br />
                <em>the luxury</em>
              </h2>
              <Image
                src="https://trubeautykey.com/images/pic4.jpg"
                alt="banner"
                width={1080}
                height={720}
                loading="lazy"
              />
            </div>
            <div className={styles.secondInfo}>
              <Image
                src="https://trubeautykey.com/images/pic5.jpg"
                alt="banner"
                width={1080}
                height={720}
                loading="lazy"
              />
              <div>
                <h2>
                  Here you can unwind and <br /> escape the stresses of
                  <br /> daily life.
                </h2>
                <p>
                  we specialize in a wide range of skin and body treatments,
                  including Nano Plasma, Freckles Removal, Moles Removal, Skin
                  Tags Removal, Tattoo Removal, Laser Hair Removal, Facelift
                  treatments, Liposonix, Scar Treatments, Chemical Peels,
                  Hyperpigmentation and Pigmentation Treatments, Brightening
                  Intimate Areas, Skin Rejuvenation, and Lips Rejuvenation. Each
                  service is thoughtfully designed to address individual
                  concerns while maintaining the highest standards of comfort
                  and care.
                </p>
                <a href="/our-services" className={styles.LearnMoreButton}>
                  Learn more
                </a>
              </div>
            </div>
          </div>

          <div className={styles.thirdInfo}>
            <div className={styles.thirdInfoContent}>
              <div>Our Services</div>
              <h2>
                We believe that <em>true beauty</em> comes from within
              </h2>
              <p>
                Unwind with our exquisite range of services designed to pamper
                you from head to toe. From soothing massages and rejuvenating
                facials to luxurious body treatments, our skilled therapists are
                dedicated to creating a personalized experience tailored to your
                unique needs.
              </p>
              <a href="/our-services" className={styles.ShowDetailsButton}>
                Show details
              </a>
            </div>
            <Image
              src="https://trubeautykey.com/images/pic3.jpg"
              alt="banner"
              width={1080}
              height={720}
              loading="lazy"
            />
          </div>
        </div>
        <div className={styles.bookingFormContainer}>
          <div className={styles.bookingForm}>
            <h2>Book Your Appointment</h2>
            <BookingForm />
          </div>
          <div className={styles.bookingInfo}>
            <h2>Let Us Meet</h2>
            <span>
              * After submitting the form, our team will contact you to confirm
              your appointment.
            </span>
          </div>
        </div>
      </main>
      <Footer />
      <Chat />
    </div>
  );
}
