import Navbar from "../Components/Navbar";
import Hero from "../Components/Hero";
import Features from "../Components/Features";
import Footer from "../Components/Footer";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">
      <main className="home-hero" id="home">
        <Navbar />
        <Hero />
      </main>

      <Features />

      <Footer />
    </div>
  );
}

export default Home;