import { useState } from "react";
import styles from "./Booking.module.css";
import { googleFormBaseUrl } from "./googleURL";

interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  date: string;
  message: string;
  time: string | null;
  guests: number;
}

export default function BookingForm() {
  const [formData, setFormData] = useState<BookingFormData>({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: null,
    message: "",
    guests: 1,
  });
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newFormData = new FormData();
    newFormData.append("entry.554490121", formData.name);
    newFormData.append("entry.1054477574", formData.email);
    newFormData.append("entry.628842537", formData.phone);
    newFormData.append("entry.242486655", formData.message); //message field

    //get date parts
    const dayjsDate = new Date(formData.date);
    const year = dayjsDate.getFullYear().toString();
    const month = (dayjsDate.getMonth() + 1).toString();
    const day = dayjsDate.getDate().toString();
    newFormData.append("entry.319510936_year", year);
    newFormData.append("entry.319510936_month", month);
    newFormData.append("entry.319510936_day", day);

    //get Time parts
    const timeParts = formData.time ? formData.time.split(":") : ["", ""];
    const hour = timeParts[0];
    const minute = timeParts[1];
    newFormData.append("entry.2063131526_hour", hour);
    newFormData.append("entry.2063131526_minute", minute);
    newFormData.append("entry.2008857735", formData.guests.toString());

    // console.log("Form Data to be sent:", Array.from(newFormData.entries()));

    const requestOptions: RequestInit = {
      method: "POST",
      body: newFormData,
      mode: "no-cors",
    };
    fetch(googleFormBaseUrl, requestOptions)
      .then((response) => {
        const result = response;
        console.log("Form submission result:", result);
        setSubmitted(true);
      })
      .catch((error) => {
        console.error("Error submitting form:", error);
      });
  };

  return (
    <div className={styles.formContainer} id="booking_form">
      {!submitted && (
        <form onSubmit={handleSubmit} className={styles.bookingForm}>
          <label>
            Name:
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Email:
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Phone:
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            <div>Date:</div>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className={styles.dateInput}
              required
            />
          </label>
          <label>
            <div>Time:</div>
            <input
              type="time"
              name="time"
              value={formData.time || ""}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Message:
            <input
              type="text"
              name="message"
              value={formData.message}
              onChange={handleChange}
            />
          </label>
          <label>
            Number of Guests:
            <input
              type="number"
              name="guests"
              value={formData.guests}
              onChange={handleChange}
              min="1"
              required
              className={styles.guests}
            />
          </label>
          <button type="submit">Book Now</button>
        </form>
      )}
      {submitted && (
        <div className={styles.confirmationMessage}>
          <h2>Thank you for your booking, {formData.name}!</h2>
          <p>
            We have received your booking for {formData.guests} guest(s) on{" "}
            {formData.date} at {formData.time}.
          </p>
        </div>
      )}
    </div>
  );
}
