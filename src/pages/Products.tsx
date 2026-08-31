import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import "./Products.css";

import { ArrowDown, ArrowRight } from "lucide-react";

/* =========================================================
   FEATURED VEHICLES
   All 6 cards are intentionally identical
========================================================= */

const vehicleProducts = [
  {
    id: 1,
    name: "TIGER MODEL - X",
    description: "Pure speed. Electrified",
    power: "0-100km/h in 4.5s",
    battery: "Battery range (500km per charge)",
    charging: "631 Horsepower",
    price: "$29000",
    image: "/blog images/products images/product1.png",
  },
  {
    id: 2,
    name: "TIGER MODEL - X",
    description: "Pure speed. Electrified",
    power: "0-100km/h in 4.5s",
    battery: "Battery range (500km per charge)",
    charging: "631 Horsepower",
    price: "$29000",
    image: "/blog images/products images/product1.png",
  },
  {
    id: 3,
    name: "TIGER MODEL - X",
    description: "Pure speed. Electrified",
    power: "0-100km/h in 4.5s",
    battery: "Battery range (500km per charge)",
    charging: "631 Horsepower",
    price: "$29000",
    image: "/blog images/products images/product1.png",
  },
  {
    id: 4,
    name: "TIGER MODEL - X",
    description: "Pure speed. Electrified",
    power: "0-100km/h in 4.5s",
    battery: "Battery range (500km per charge)",
    charging: "631 Horsepower",
    price: "$29000",
    image: "/blog images/products images/product1.png",
  },
  {
    id: 5,
    name: "TIGER MODEL - X",
    description: "Pure speed. Electrified",
    power: "0-100km/h in 4.5s",
    battery: "Battery range (500km per charge)",
    charging: "631 Horsepower",
    price: "$29000",
    image: "/blog images/products images/product1.png",
  },
  {
    id: 6,
    name: "TIGER MODEL - X",
    description: "Pure speed. Electrified",
    power: "0-100km/h in 4.5s",
    battery: "Battery range (500km per charge)",
    charging: "631 Horsepower",
    price: "$29000",
    image: "/blog images/products images/product1.png",
  },
];

/* =========================================================
   MERCHANDISE
   The image path here is temporary until you give me the
   actual merchandise image filename.
========================================================= */

const merchandiseProducts = [
  {
    id: 1,
    name: "TIGER RACING BEANIE HAT",
    description:
      "Figma ipsum component variant main layer. List hand overflow shadow main. Subtract ellipse community star overflow invite undo plugin. Prototype undo text outline fill invite component. Effect community pen text bullet slice select selection pixel blur.",
    price: "$2",
    image: "/blog images/products images/product3.png",
  },
  {
    id: 2,
    name: "TIGER RACING BEANIE HAT",
    description:
      "Figma ipsum component variant main layer. List hand overflow shadow main. Subtract ellipse community star overflow invite undo plugin. Prototype undo text outline fill invite component. Effect community pen text bullet slice select selection pixel blur.",
    price: "$2",
    image: "/blog images/products images/product3.png",
  },
  {
    id: 3,
    name: "TIGER RACING BEANIE HAT",
    description:
      "Figma ipsum component variant main layer. List hand overflow shadow main. Subtract ellipse community star overflow invite undo plugin. Prototype undo text outline fill invite component. Effect community pen text bullet slice select selection pixel blur.",
    price: "$2",
    image: "/blog images/products images/product3.png",
  },
];

function Products() {
  return (
    <div className="products-page">

      {/* =====================================================
          NAVBAR
      ====================================================== */}

      <Navbar />


      {/* =====================================================
          HERO SECTION
      ====================================================== */}

      <section className="products-hero">

        <div className="products-hero-image">
          <img
            src="/blog images/products images/product20.png"
            alt="Tiger Motors electric vehicle"
          />
        </div>

        <div className="products-hero-overlay"></div>

        <div className="products-hero-content">

          <div className="hero-text">

            <h1>
              OUR CARS, YOUR STATEMENT
            </h1>

            <p>
              Explore our lineup of electric race cars designed for
              speed, safety, and ambition.
            </p>

          </div>

        </div>


        {/* FIND YOUR CAR */}

        <button
          className="find-car-button"
          type="button"
        >

          <span className="find-car-icon">
            <ArrowDown
              size={22}
              strokeWidth={1.5}
            />
          </span>

          <span className="find-car-text">
            FIND YOUR CAR
          </span>

        </button>

      </section>



      {/* =====================================================
          FEATURED VEHICLES
      ====================================================== */}

      <section className="featured-section">

        <div className="featured-title">
          <span>FEATURED VEHICLES</span>
        </div>


        <div className="vehicle-grid">

          {vehicleProducts.map((vehicle) => (

            <article
              className="vehicle-card"
              key={vehicle.id}
            >

              {/* IMAGE */}

              <div className="vehicle-image-wrapper">

                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="vehicle-image"
                />

              </div>


              {/* CONTENT */}

              <div className="vehicle-card-content">

                <h3>
                  {vehicle.name}
                </h3>

                <p className="vehicle-description">
                  {vehicle.description}
                </p>

                <p className="vehicle-spec">
                  {vehicle.power}
                </p>

                <p className="vehicle-spec">
                  {vehicle.battery}
                </p>

                <p className="vehicle-spec">
                  {vehicle.charging}
                </p>


                {/* PRICE + BUTTON */}

                <div className="vehicle-card-bottom">

                  <div className="vehicle-price">

                    <span>
                      TOTAL PRICE
                    </span>

                    <strong>
                      {vehicle.price}
                    </strong>

                  </div>


                  <button
                    className="vehicle-details-button"
                    type="button"
                  >

                    VIEW DETAILS

                    <ArrowRight size={10} />

                  </button>

                </div>

              </div>

            </article>

          ))}

        </div>


        {/* BUTTONS UNDER THE SIX CARDS */}

        <div className="featured-buttons">

          <button
            className="explore-models-button"
            type="button"
          >

            EXPLORE ALL MODELS

            <ArrowRight size={11} />

          </button>


          <button
            className="join-movement-button"
            type="button"
          >

            JOIN THE MOVEMENT

            <ArrowRight size={11} />

          </button>

        </div>

      </section>



      {/* =====================================================
          LIMITED EDITION DROP
      ====================================================== */}

      <section className="limited-edition-section">

        <div className="limited-edition-content">

          <span className="limited-label">
            LIMITED EDITION DROP
          </span>


          <p className="limited-description">
            GET THE TIGER M SERIES LAUNCH EDITION WITH
            EXCLUSIVE RACING JACKET ONLY THIS SEMESTER
          </p>

        </div>


        {/* JACKET */}

        <div className="limited-jacket">

          {/*
            TEMPORARY IMAGE:
            Replace product1.png when you give me
            the actual jacket filename.
          */}

          <img
            src="/blog images/products images/product-jacket.png"
            alt="Tiger Motors limited edition racing jacket"
          />

        </div>


        {/* VEHICLE */}

        <div className="limited-vehicle">

          {/*
            TEMPORARY IMAGE:
            Replace product1.png when you give me
            the actual limited edition SUV filename.
          */}

          <img
            src="/blog images/products images/lucid-motors-lucid-gravity-grand1.png"
            alt="Tiger Motors limited edition vehicle"
          />

        </div>

      </section>



      {/* =====================================================
          GEAR UP WITH TIGER
      ====================================================== */}

      <section className="gear-section">

        <div className="gear-heading">

          <h2>
            GEAR UP WITH TIGER
          </h2>

          <p>
            Show your Tiger spirit with exclusive bags, hats,
            and jacket designed for speed and style.
          </p>

        </div>


        {/* MERCHANDISE CARDS */}

        <div className="merchandise-grid">

          {merchandiseProducts.map((product) => (

            <article
              className="merchandise-card"
              key={product.id}
            >

              {/* PRODUCT IMAGE */}

              <div className="merchandise-image-wrapper">

                <img
                  src={product.image}
                  alt={product.name}
                  className="merchandise-image"
                />

              </div>


              {/* PRODUCT CONTENT */}

              <div className="merchandise-content">

                <h3>
                  {product.name}
                </h3>


                <p>
                  {product.description}
                </p>


                <div className="merchandise-bottom">

                  <div className="merchandise-price">

                    <span>
                      TOTAL PRICE
                    </span>

                    <strong>
                      {product.price}
                    </strong>

                  </div>


                  <button
                    className="merchandise-details-button"
                    type="button"
                  >

                    VIEW DETAILS

                    <ArrowRight size={11} />

                  </button>

                </div>

              </div>

            </article>

          ))}

        </div>


        {/* SHOP ALL */}

        <div className="shop-merchandise-wrapper">

          <button
            className="shop-merchandise-button"
            type="button"
          >

            SHOP ALL MERCHANDISE

            <ArrowRight size={14} />

          </button>

        </div>

      </section>



      {/* =====================================================
          FOOTER
      ====================================================== */}

      <Footer />

    </div>
  );
}

export default Products;