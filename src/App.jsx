import "./App.css";
import Navbar from "./components/navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Footer from "./components/footer";
import Help from "./components/Help";

function App() {
  return (
    <div className="bg-[#C5E6F0]">
      <Navbar />
      <Hero />
      <About />
      <Help />
      <Footer />
    </div>
  );
}

export default App;
