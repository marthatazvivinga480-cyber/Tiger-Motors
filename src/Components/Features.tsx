import {
  ArrowLeft,
  ArrowRight,
  ChartNoAxesCombined,
  LockKeyhole,
  RefreshCw,
} from "lucide-react";

const valueCards = [
  {
    title: "STATUS",
    icon: ChartNoAxesCombined,
    heading: "THE NEXT CLASS STARTS HERE",
    text: "Ownership is exclusive access. Drive a symbol of future success and join an elite circle through the Tiger Motors Racing Academy and members only inner circle.",
  },
  {
    title: "SECURITY",
    icon: LockKeyhole,
    heading: "ENGINEERED FOR TOMORROW'S PEACE OF MIND.",
    text: "Beyond a state-of-the-art chassis, our security is future-proof. Advanced software safeguards your data and investment, ensuring best in class safety and privacy on every drive.",
  },
  {
    title: "TRUST & SEAMLESSNESS",
    icon: RefreshCw,
    heading: "YOUR OWNERSHIP, SIMPLIFIED",
    text: "From online customization to subscription maintenance and seamless digital integration, every step of your ownership is designed to be hassle-free.",
  },
];

const blogPosts = [
  {
    image: "/img%20Tiger%20Motors/5 eletric ways.jpg",
    title: "5 WAYS ELECTRIC RACING IS TAKING OVER CAMPUSES",
    text: "Driving the Tiger Model 1 makes me feel like I'm part of the future. It's not just the speed, it's the confidence that comes with knowing I’m driving something safe, electric, and ahead of its time. People notice, and that’s a feeling you can’t buy anywhere else.",
    date: "Sept 25, 2025 · 6 min read",
  },
  {
    image: "/img%20Tiger%20Motors/the science behind.png",
    title: "THE SCIENCE BEHIND TIGER MOTORS’ SPEED",
    text: "A closer look at the tech that makes Tiger cars fast, safe and electrifying.",
    date: "Sept 20, 2025 · 4 min read",
  },
  {
    image: "/img%20Tiger%20Motors/why tiger motors.jpg",
    title: "WHY STUDENTS CHOOSE TIGER MOTORS",
    text: "Hear from students about how Tiger Motors represents more than a car.",
    date: "Sept 16, 2025 · 8 min read",
  },
];

function Features() {
  return (
    <section className="features-page" id="products">
      {/* VALUES */}
      <section className="values-section">
        <div className="section-heading">
          <h2>OUR VALUES DRIVE US FORWARD</h2>

          <p>
            At Tiger Motors, we build more than electric race cars, we build
            trust, ambition and a future driven by innovation.
          </p>
        </div>

        <div className="values-grid">
          {valueCards.map((card) => {
            const Icon = card.icon;

            return (
              <article className="value-card" key={card.title}>
                <h3>{card.title}</h3>

                <span className="value-icon">
                  <Icon
                    size={34}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </span>

                <h4>{card.heading}</h4>

                <p>{card.text}</p>

                <button type="button">
                  JOIN THE INNER CIRCLE
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* CARS */}
      <section className="cars-section">
        <div className="section-heading">
          <h2>OUR CARS, YOUR STATEMENT</h2>

          <p>
            Explore the electric race cars redefining speed, safety, and
            ambition for the next generation.
          </p>
        </div>

        <div className="car-stage">
          <button
            className="car-arrow left-arrow"
            type="button"
            aria-label="Previous car"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>

          <img
            className="type-r-image"
            src="/img%20Tiger%20Motors/statement.png"
            alt="Tiger Type R electric car"
          />

          <button
            className="car-arrow right-arrow"
            type="button"
            aria-label="Next car"
          >
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="car-details">
          <div className="car-info">
            <h3>TIGER TYPE - R</h3>

            <p>Pure speed. Electrified.</p>

            <span>0–100km/hr in 4.5s</span>
            <span>Battery range (500km per charge)</span>
            <span>631 Horsepower</span>
          </div>

          <button type="button" className="view-details-btn">
            <span>VIEW DETAILS</span>
            <ArrowRight size={13} aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* BLOG */}
      <section className="blog-section" id="blog">
        <div className="section-heading">
          <h2>FROM THE BLOG</h2>

          <p>
            Insights on electric racing, innovation and the Tiger lifestyle
          </p>
        </div>

        <div className="blog-grid">
          {blogPosts.map((post) => (
            <article className="blog-card" key={post.title}>
              <img src={post.image} alt={post.title} />

              <div className="blog-card-content">
                <h3>{post.title}</h3>

                <p>{post.text}</p>

                <small>{post.date}</small>
              </div>

              <a href="#read-more">
                <span>READ MORE</span>
                <ArrowRight size={13} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* VIP */}
      <section className="vip-section">
        <div className="section-heading">
          <h2>
            GET EXCLUSIVE UPDATES. JOIN THE TIGER MOTORS VIP LIST
          </h2>

          <p>
            Subscribe with your email and be the first to hear about new cars,
            events, and exclusive offers.
          </p>
        </div>

        <div className="vip-banner">
          <img
            src="/img%20Tiger%20Motors/get.jpg"
            alt="Tiger Motors VIP electric car"
          />

          <div className="vip-overlay" />

          <form className="vip-form">
            <input
              type="email"
              name="email"
              placeholder="ENTER YOUR EMAIL ADDRESS"
              aria-label="Email address"
              autoComplete="email"
            />

            <button type="submit">
              SUBSCRIBE NOW
            </button>
          </form>
        </div>
      </section>
    </section>
  );
}

export default Features;