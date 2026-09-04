import {
  Diamond,
  Rocket,
  Target,
  Zap,
  Trophy,
  UsersRound,
  Handshake,
  Flag,
  ChevronDown,
} from "lucide-react";

import {
  FaInstagram,
  FaXTwitter,
  FaFacebook,
} from "react-icons/fa6";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import "./About.css";

const team = [
  {
    name: "TENDAI MUKAMURI",
    role: "CEO & Founder",
    image: "/Tiger Motors About img/Tendai Mukamuri.jpg",
    instagram: "https://www.instagram.com/",
    x: "https://x.com/",
    facebook: "https://www.facebook.com/",
  },
  {
    name: "CHIPO MUTAMBA",
    role: "Chief Engineer",
    image: "/Tiger Motors About img/chipo.jpg",
    instagram: "https://www.instagram.com/",
    x: "https://x.com/",
    facebook: "https://www.facebook.com/",
  },
  {
    name: "FUNIE FRANKLIN ZHUWAO",
    role: "Head of Design",
    image: "/Tiger Motors About img/funnie.jpg",
    instagram: "https://www.instagram.com/",
    x: "https://x.com/",
    facebook: "https://www.facebook.com/",
  },
  {
    name: "MARCUS FRABRIANO",
    role: "Community Lead",
    image: "/Tiger Motors About img/marcus.jpg",
    instagram: "https://www.instagram.com/",
    x: "https://x.com/",
    facebook: "https://www.facebook.com/",
  },
];

const partnerLogos = [
  "logo1.png",
  "logo2.png",
  "logo3.png",
  "logo4.png",
  "Logo 5.png",
  "logo6.png",
  "logo9.png",
  "Logo10.png",
];

function About() {
  return (
    <main className="about-page">
      <Navbar overlay />

      <section className="about-hero">

        <div className="about-hero-text">
          <h2>ABOUT TIGER MOTORS</h2>

          <p>
            Born in Zimbabwe, built for the world. We create electric race
            cars and a lifestyle for the next generation.
          </p>
        </div>

        <div className="scroll-indicator" aria-hidden="true">
          <ChevronDown />
        </div>
      </section>


      <section className="about-section story-section">

        <h2>HOW IT ALL BEGAN</h2>

        <p className="section-intro">
          Tiger Motors was born from a simple idea: what if speed, safety, and
          sustainability could come together in one car? We are building a
          future where performance has purpose.
        </p>

        <div className="about-cards">

          <article className="about-card">
            <span aria-hidden="true">
              <Target />
            </span>

            <h3>MISSION</h3>

            <p>
              To redefine performance for a new generation with electric cars
              that are fast, safe, and sustainable.
            </p>
          </article>


          <article className="about-card">
            <span aria-hidden="true">
              <Rocket />
            </span>

            <h3>VISION</h3>

            <p>
              To put Africa at the forefront of the electric revolution led by
              young drivers and innovators.
            </p>
          </article>


          <article className="about-card">
            <span aria-hidden="true">
              <Diamond />
            </span>

            <h3>VALUES</h3>

            <p>
              Speed, safety, community, innovation, and bold thinking.
            </p>
          </article>

        </div>
      </section>


      <section className="about-section partners">

        <h2>TRUSTED & SUPPORTED BY</h2>

        <div className="partner-list">
          {[0, 1].map((group) => (
            <div
              className="partner-group"
              key={group}
              aria-hidden={group === 1}
            >
              {partnerLogos.map((logo) => (
                <img
                  key={logo}
                  src={`/Tiger Motors About img/${logo}`}
                  alt=""
                />
              ))}
            </div>
          ))}
        </div>

      </section>


      <section className="about-section">

        <h2>MEET THE TEAM</h2>

        <div className="team-grid">

          {team.map((member) => (
            <article
              className="team-card"
              key={member.name}
            >

              <img
                src={member.image}
                alt={member.name}
              />

              <h3>{member.name}</h3>

              <p>{member.role}</p>

              <div className="team-socials">

                <a
                  href={member.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} Instagram`}
                >
                  <FaInstagram />
                </a>

                <a
                  href={member.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} X`}
                >
                  <FaXTwitter />
                </a>

                <a
                  href={member.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} Facebook`}
                >
                  <FaFacebook />
                </a>

              </div>

            </article>
          ))}

        </div>
      </section>


      <section className="difference-section">

        <div
          className="difference-icon"
          aria-hidden="true"
        >
          <Zap />
        </div>

        <h2>WHAT MAKES US DIFFERENT</h2>

        <p>
          We are the first automotive brand built by and for young people.
          While others focus on luxury or performance, we focus on{" "}
          <strong>
            community, culture, and connection.
          </strong>
        </p>

      </section>


      <section className="about-section trust-section">

        <h2>WHY YOU CAN TRUST US</h2>

        <div className="trust-grid">

          <div className="trust-item">
            <span className="trust-icon" aria-hidden="true">
              <Trophy />
            </span>

            <p>
              Award-winning electric vehicle technology
            </p>
          </div>


          <div className="trust-item">
            <span className="trust-icon" aria-hidden="true">
              <UsersRound />
            </span>

            <p>
              Founded and led by young African entrepreneurs
            </p>
          </div>


          <div className="trust-item">
            <span className="trust-icon" aria-hidden="true">
              <Handshake />
            </span>

            <p>
              Transparent community-driven development
            </p>
          </div>


          <div className="trust-item">
            <span className="trust-icon" aria-hidden="true">
              <Flag />
            </span>

            <p>
              Featured in major automotive and tech publications
            </p>
          </div>

        </div>

      </section>


      <section
        className="movement"
        id="movement"
      >

        <div className="movement-content">

          <h2>
            WANT TO BE PART OF THE MOVEMENT?
          </h2>

          <p>
            Join thousands of young drivers who are already part of the Tiger
            family. Whether you're ready to drive electric or just want to be
            part of the brand, we've got you covered.
          </p>

        </div>


        <div className="movement-buttons">

          <a
            className="join-button"
            href="/products"
          >
            EXPLORE CARS →
          </a>

          <a
            className="outline-button"
            href="/contact"
          >
            SHOP MERCH →
          </a>

        </div>

      </section>

      <Footer />

    </main>
  );
}

export default About;