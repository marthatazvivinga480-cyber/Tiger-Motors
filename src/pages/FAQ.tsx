import "./FAQ.css";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import {
  Search,
  BatteryCharging,
  ShoppingCart,
  CreditCard,
  MapPin,
  ShieldCheck,
  Bell,
} from "lucide-react";

function FAQ() {
  return (
    <main className="faq-page">
      <Navbar />

      <section className="faq-section">
        <div className="faq-header">
          <h1>FREQUENTLY ASKED QUESTIONS</h1>

          <p>
            Everything you need to know about Tiger Motors cars,
            <br />
            merch, and more.
          </p>

          <div className="faq-search">
            <Search size={14} />

            <input
              type="text"
              placeholder="SEARCH HERE"
            />
          </div>
        </div>

        <div className="faq-grid">
          <div className="faq-item">
            <div className="faq-icon">
              <BatteryCharging size={16} />
            </div>

            <h3>ARE TIGER CARS FULLY ELECTRIC?</h3>

            <p>
              Yes, all our models are 100% electric,
              built for speed, safety, and sustainability.
            </p>
          </div>

          <div className="faq-item">
            <div className="faq-icon">
              <ShoppingCart size={16} />
            </div>

            <h3>HOW DO I BUY A TIGER MOTORS CAR?</h3>

            <p>
              Explore models online, customize, and
              connect with our dealership.
            </p>
          </div>

          <div className="faq-item">
            <div className="faq-icon">
              <CreditCard size={16} />
            </div>

            <h3>DO YOU OFFER PAYMENT PLANS?</h3>

            <p>
              Yes, flexible plans and subscriptions are
              available.
            </p>
          </div>

          <div className="faq-item">
            <div className="faq-icon">
              <MapPin size={16} />
            </div>

            <h3>WHERE ARE YOUR DEALERSHIPS?</h3>

            <p>
              Harare and Bulawayo, with plans to
              expand.
            </p>
          </div>

          <div className="faq-item">
            <div className="faq-icon">
              <ShieldCheck size={16} />
            </div>

            <h3>WHAT IF I CAN’T AFFORD A CAR YET?</h3>

            <p>
              You can still join the movement with our
              merch and community events.
            </p>
          </div>

          <div className="faq-item">
            <div className="faq-icon">
              <Bell size={16} />
            </div>

            <h3>HOW DO I STAY UPDATED ON NEW LAUNCHES?</h3>

            <p>
              Sign up for our newsletter or follow us on
              social media.
            </p>
          </div>
        </div>

        <div className="faq-contact">
          <div className="faq-contact-text">
            <h2>STILL HAVE QUESTIONS</h2>

            <p>
              Can't find the answer you're looking for?
              Please chat to our friendly team
            </p>
          </div>

          <a
            href="/contact"
            className="faq-contact-button"
          >
            GET IN TOUCH <span>→</span>
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default FAQ;