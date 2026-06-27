import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Research from "./components/Research";
import Publications from "./components/Publications";
import Supervision from "./components/Supervision";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";



import "./styles/App.css";

function App() {

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Research />
      <Publications />
      <Supervision />
      <Education />
      <Skills />
      <Contact />
      <Footer />

    </>
  );
}
export default App;
