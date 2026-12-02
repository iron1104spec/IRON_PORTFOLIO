import Navbar from "../components/Navbar";
import Hero from "../sections/Hero";
import "../styles/home-page.css";

function HomePage() {
  return (
    <main className="home-page">
      <Navbar />
      <Hero />
    </main>
  );
}

export default HomePage;