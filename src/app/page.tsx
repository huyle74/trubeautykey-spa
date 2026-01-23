"use client";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer";
import Chat from "@/components/Chat/Chat";
import styles from "./page.module.css";
import BookingForm from "@/components/BookingForm/BookingForm";

export default function Home() {
  return (
    <div>
      <Header />
      <main className={styles.main}>
        <div className={styles.container}>
          <h1 className={styles.title}>TruBeauty Key Spa</h1>
          <p className={styles.description}>
            Welcome to your premium spa and beauty destination
          </p>
        </div>
        <BookingForm />
      </main>
      <Footer />
      <Chat />
    </div>
  );
}
