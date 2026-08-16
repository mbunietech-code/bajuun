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
import AdminLayout from "./admin/AdminLayout.jsx";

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
      <Routes>
        <Route path="/admin/dashboard" element={<AdminLayout />} />

        <Route
          path="/"
          element={
            <>
              <Nav />
              <Home />
              <Back_top />
              <Footer />
            </>
          }
        />

        <Route
          path="/about"
          element={
            <>
              <Nav />
              <About />
              <Back_top />
              <Footer />
            </>
          }
        />

        <Route
          path="/service"
          element={
            <>
              <Nav />
              <ServiceDetails />
              <Back_top />
              <Footer />
            </>
          }
        />

        <Route
          path="/projects"
          element={
            <>
              <Nav />
              <Projects />
              <Back_top />
              <Footer />
            </>
          }
        />

        <Route
          path="/contact"
          element={
            <>
              <Nav />
              <Contact />
              <Back_top />
              <Footer />
            </>
          }
        />
      </Routes>
    </>
  );
}

export default App;