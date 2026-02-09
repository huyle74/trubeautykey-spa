"use client";

import Image from "next/image";
import Header from "@/components/Header";
import BookingForm from "@/components/BookingForm";
import Chat from "@/components/Chat";
import styles from "./page.module.css";

export default function ContactUs() {
  return (
    <div className={styles.body}>
      <Header />
      <h1 className={styles.title}>
        Let Contact <span>Us</span>
      </h1>
      <div className={styles.container}>
        <div className={styles.formContainer}>
          <h2>Book Now</h2>
          <BookingForm />
        </div>

        <div className={styles.InfoContainer}>
          <h1>Where you find us</h1>
          <div className={styles.InfoDetailContainer}>
            <div className={styles.ContactInfoContainer}>
              <div className={styles.InfoItem}>
                <p>Phone</p>
                <a href="tel:+14083485603" className={styles.LinkContainer}>
                  <p>(+1) 408-348-5603</p> <ImageLine />
                </a>
              </div>
              <div className={styles.InfoItem}>
                <p>Email</p>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=trubeautykey@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.LinkContainer}
                >
                  <p>trubeautykey@gmail.com</p>
                  <ImageLine />
                </a>
              </div>
              <div className={styles.InfoItem}>
                <p>Address</p>
                <a
                  href="https://maps.app.goo.gl/kcXjyKE21gHC5Dyc7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.LinkContainer}
                >
                  <p>San Jose, CA 95122</p>
                  <ImageLine />
                </a>
              </div>
            </div>
            <div className={styles.InfoItem}>
              <p>Working Hours</p>
              <a className={styles.LinkContainer}>
                <div className={styles.WorkingHoursContainer}>
                  <p>
                    <span>Monday</span>
                    <span>10:30 AM - 6:00 PM</span>
                  </p>
                  <p>
                    <span>Tuesday</span>
                    <span>10:30 AM - 6:00 PM</span>
                  </p>
                  <p>
                    <span>Tuesday</span>
                    <span>10:30 AM - 6:00 PM</span>
                  </p>
                  <p>
                    <span>Wednesday</span>
                    <span>10:30 AM - 6:00 PM</span>
                  </p>
                  <p>
                    <span>Thursday</span>
                    <span>10:30 AM - 6:00 PM</span>
                  </p>
                  <p>
                    <span>Friday</span>
                    <span>10:30 AM - 6:00 PM</span>
                  </p>
                  <p>
                    <span>Saturday</span>
                    <span>10:30 AM - 6:00 PM</span>
                  </p>
                  <p>
                    <span>Sunday</span>
                    <span>10:30 AM - 6:00 PM</span>
                  </p>
                </div>
              </a>
            </div>
          </div>
          <div className={styles.InfoItem}>
            <iframe
              className={styles.Map}
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3172.466397289151!2d-121.85980981426388!3d37.331465531005136!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fccd50b51c28f%3A0x9c2f6587cc69ff99!2sSan%20Jose%20Vietnam%20Town!5e0!3m2!1sen!2s!4v1769330054914!5m2!1sen!2s"
              width="600"
              height="450"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          <p className={styles.InfoItem} style={{ fontSize: "0.9rem" }}>
            &copy; 2025 TruBeauty Key. All rights
            reserved.
          </p>
        </div>
      </div>
      <Chat />
    </div>
  );
}

const ImageLine = ({ style }: { style?: React.CSSProperties }) => {
  return (
    <Image
      className={styles.LineImage}
      src="https://trubeautykey.com/images/line.png"
      alt="line"
      width={200}
      height={5}
      style={style}
    />
  );
};
