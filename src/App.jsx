
import "./styles/global/App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ExploreSkills from "./components/ExploreSkills";
import HowItWorks from "./components/HowItWorks";
import Community from "./components/Community";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ExploreSkills />
        <HowItWorks />
        <Community />
        <Footer />
      </main>
    </>
  );
}

export default App;
