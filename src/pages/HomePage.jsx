
import Navbar from "../components/Navbar";
import Hero from "../sections/Hero";
import Projects from "../sections/Projects";
import About from "../components/About";
import "../styles/home-page.css";

function HomePage() {
  return (
    <main className="home-page">
      <Navbar />
      <Hero />
      <Projects />
      <About />
    </main>
  );
}

export default HomePage;