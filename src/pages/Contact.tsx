import "./Contact.css";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import {
  FaInstagram,
  FaXTwitter,
  FaFacebookF,
  FaLinkedinIn,
} from "react-icons/fa6";
import { Mail, Phone } from "lucide-react";
import { FormEvent, useState } from "react";

function Contact() {
  const [status, setStatus] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("SENDING...");

    const form = new FormData(event.currentTarget);
    const response = await fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(form.entries())),
    });

    setStatus(response.ok ? "MESSAGE SENT" : "UNABLE TO SEND MESSAGE");
    if (response.ok) event.currentTarget.reset();
  }

  return (
    <main className="contact-page">
      <Navbar />
      <section className="contact-hero">
        <div className="contact-hero-content">
          

          <h2>GET IN TOUCH WITH TIGER MOTORS</h2>

          <p>
            Have a question or need support? We're here to help
          </p>
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-grid">
          <form className="contact-form" onSubmit={handleSubmit}>
            <h2>HOW CAN WE HELP YOU?</h2>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">YOUR NAME</label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="ENTER YOUR NAME"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">EMAIL ADDRESS</label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="ENTER YOUR EMAIL"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">SUBJECT</label>

              <select id="subject" name="subject" defaultValue="" required>
                <option value="" disabled>
                  SELECT A SUBJECT
                </option>

                <option value="cars">
                  Cars &amp; Products
                </option>

                <option value="partnership">
                  Partnership
                </option>

                <option value="events">
                  Events
                </option>

                <option value="support">
                  General Enquiry
                </option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">MESSAGE</label>

              <textarea
                id="message"
                name="message"
                rows={7}
                placeholder="TELL US HOW WE CAN HELP"
                required
              />
            </div>

            <button
              type="submit"
              className="contact-submit"
            >
              SEND MESSAGE <span>→</span>
            </button>
            {status && <p role="status">{status}</p>}
          </form>

          <div className="contact-info">
            <h2>CONTACT INFORMATION</h2>

            <div className="contact-detail">
              <h3><Mail className="contact-icon" /> EMAIL</h3>
              <a href="mailto:support@tigermotors.com">
                support@tigermotors.com
              </a>
            </div>

            <div className="contact-detail">
              <h3><Phone className="contact-icon" /> PHONE</h3>
              <a href="tel:+263777234567">+263 777 234 567</a>
            </div>

            <div className="dealership-list">
              <div className="dealership-row">
                <div className="contact-detail">
                  <h3><Phone className="contact-icon" /> HARARE DEALERSHIP</h3>
                  <p>Tiger Motors Harare HQ<br />123 Samora Machel Avenue<br />Harare, Zimbabwe</p>
                </div>
                <div className="contact-detail opening-hours">
                  <h3>OPENING HOURS</h3>
                  <p>Mon - Fri : 8:00am - 6:00pm<br />Sat : 9:00am - 2:00pm<br />Sun : Closed</p>
                </div>
              </div>

              <div className="dealership-row">
                <div className="contact-detail">
                  <h3><Phone className="contact-icon" /> BULAWAYO DEALERSHIP</h3>
                  <p>Tiger Motors Harare HQ<br />123 Joshua Nkomo Street<br />Bulawayo, Zimbabwe</p>
                </div>
                <div className="contact-detail opening-hours">
                  <h3>OPENING HOURS</h3>
                  <p>Mon - Fri : 8:00am - 6:00pm<br />Sat : 9:00am - 2:00pm<br />Sun : Closed</p>
                </div>
              </div>
            </div>

            <div className="follow-us">
              <h3>FOLLOW US</h3>
              <div className="social-icons">
                <a href="#instagram" aria-label="Instagram"><FaInstagram /></a>
                <a href="#x" aria-label="X"><FaXTwitter /></a>
                <a href="#facebook" aria-label="Facebook"><FaFacebookF /></a>
                <a href="#linkedin" aria-label="LinkedIn"><FaLinkedinIn /></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-cta">
        <div>
          <h2>READY TO JOIN THE MOVEMENT?</h2>

          <p>
            Discover the cars, technology and community behind Tiger Motors.
          </p>
        </div>

        <a
          href="/products"
          className="contact-cta-button"
        >
          EXPLORE OUR CARS →
        </a>
      </section>
      <Footer />
    </main>
  );
}

export default Contact;