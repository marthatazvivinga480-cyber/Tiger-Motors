import { useState } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import "./Blog.css";

const blogPosts = [
  {
    id: 1,
    image: "/blog images/Rectangle 9.png",
    date: "Sept 20, 2025",
    title: "THE SCIENCE BEHIND TIGER MOTORS SPEED",
    text: "A closer look at tech that makes Tiger cars fast, safe electrifying",
  },
  {
    id: 2,
    image: "/blog images/Rectangle 8 (1).png",
    category: "INNOVATION",
    date: "Sept 20, 2025",
    title: "WHY THE FUTURE OF DRIVING BELONG TO STUDENTS",
    text: "Meet the generation shaping Africa's electric revolution.",
  },
  {
    id: 3,
    image: "/blog images/Rectangle 10.png",
    category: "AUTOMOTIVE",
    date: "16 AUG 2026",
    title: "WHY GOING ELETRIC IS AFRICA'S SMARTNEST MOVE YET",
    text: "A closer look at that tech that makes Tiger cars fast, safe and electrifying.",
  },
  {
    id: 4,
    image: "/blog images/Rectangle 11.png",
    category: "PERFORMANCE",
    date: "Sept 20, 2025",
    title: "CHARGING FORWARD: INSIDE ZIMBABWE'S ELECTRIC CAR SCENE",
    text: "A look at the startups turning ambition into acceleration.",
  },
  {
    id: 5,
    image: "/blog images/blog 11.png",
    category: "TECHNOLOGY",
    date: "Sept 20, 2025",
    title: "REDEFINING SPEED: THE RISE OF ELETRIC RACING IN AFRICA.",
    text: "Meet the generation shaping Africa's eletric revolution.",
  },
  {
    id: 6,
    image: "/blog images/blog.png",
    category: "TECHNOLOGY",
    date: "Sept 20, 2026",
    title: "CHARGING THE FUTURE",
    text: "It's more than cars, it's community, culture and creative energy.",
  },
];

const categories = [
  "ALL",
  "AUTOMOTIVE",
  "ELECTRIC MOBILITY",
  "TECHNOLOGY",
  "INNOVATION",
  "PERFORMANCE",
];

function Blog() {
  const [activeCategory, setActiveCategory] = useState("ALL");

  const filteredPosts =
    activeCategory === "ALL"
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeCategory);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
  };

  return (
    <div className="blog-page">
      <Navbar />

      <main>
        {/* =================================
            HERO
        ================================= */}

        <section className="blog-hero">
          <img
            src="/blog images/blog2.jpg"
            alt="Tiger Motors electric vehicle"
          />

          <div className="blog-hero-overlay">
            <span>TIGER MOTORS</span>

            <h1>
              TIGER MOTORS BLOG
            </h1>

            <p>
              Stories of speed, style and innovation 
            </p>
          </div>
        </section>

        {/* =================================
            BLOG INTRO
        ================================= */}

        <section className="blog-intro">
          <div className="blog-intro-text">
            <span className="blog-label">TIGER MOTORS BLOG</span>

            <h2>
              STORIES THAT
              <br />
              MOVE YOU
            </h2>

            <p>
              Explore the latest automotive news, technology, design and
              innovations from Tiger Motors.
            </p>
          </div>

          <button
            type="button"
            className="blog-top-button"
            onClick={() => setActiveCategory("ALL")}
          >
            VIEW ALL
            <span>→</span>
          </button>
        </section>

        {/* =================================
            BLOG CONTENT
        ================================= */}

        <section className="blog-content">
          {/* CATEGORY FILTER */}

          <div
            className="blog-categories"
            role="tablist"
            aria-label="Blog categories"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={activeCategory === category ? "active" : ""}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* BLOG GRID */}

          <div className="blog-grid">
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post) => (
                <article className="blog-card" key={post.id}>
                  {/* IMAGE */}

                  <div className="blog-image">
                    <img src={post.image} alt={post.title} loading="lazy" />
                  </div>

                  {/* CONTENT */}

                  <div className="blog-card-content">
                    <h3>{post.title}</h3>

                    <p>{post.text}</p>

                    <div className="blog-meta">
                      <small>{post.date} · {post.category || 'AUTOMOTIVE'}</small>
                    </div>

                    <button type="button" className="read-more">
                      READ MORE
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </article>
              ))
            ) : (
              <div className="blog-empty">
                <p>No articles available in this category yet.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Blog;