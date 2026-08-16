import { Routes, Route } from 'react-router-dom';
import Nav from './pages/nav.jsx';
import Hero from './pages/hero.jsx';
import Resume from './pages/resume.jsx';
import Skills from "./pages/skills.jsx";
import Footer from "./pages/footer.jsx";
import Company from "./pages/company.jsx";
import Services from "./pages/services.jsx";
import Contact from "./pages/contact.jsx";
import Back_top from "./pages/back_top.jsx";
import About from "./pages/about.jsx";
import Projects from "./pages/Projects.jsx";
import ServiceDetails from "./pages/service_details.jsx";

function Home() {
  return (
    <>
      <Hero />
      <Resume />
      <Services />
      <Skills />
      <Company />
    </>
  );
}

function App() {
  return (
    <>
      <Nav />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<ServiceDetails />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {/* Zinawekwa hapa chini ili zionekane kwenye kurasa zote */}
      <Back_top />
      <Footer />
    </>
  );
}

export default App;