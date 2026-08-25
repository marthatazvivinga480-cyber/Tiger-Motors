import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Features from "./Components/Features";
import Footer from "./Components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <main className="hero" id="home">
        <Navbar/>
        <Hero />
      </main>

      <Features/>
      <Footer/>
    </>
  );
}

export default App;