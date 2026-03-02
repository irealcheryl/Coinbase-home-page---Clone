import "./App.css";
import CryptoTickerSection from "./components/CryptoTickerSection";
import Footer from "./components/Footer";
import GridSection from "./components/GridSection";
import HeroSection from "./components/HeroSection";
import HomeSignUpSection from "./components/HomeSignUpSection";
import LearnMoreSection from "./components/LearnMoreSection";
import NavBar from "./components/NavBar";

function App() {
  return (
    <>
      <NavBar />
      <HeroSection />
      <CryptoTickerSection />
      <GridSection />
      <LearnMoreSection />
      <HomeSignUpSection />
      <Footer />
    </>
  );
}

export default App;
