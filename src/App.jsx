import { Routes, Route, Navigate } from 'react-router-dom';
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
import VisitTracker from "./components/VisitTracker.jsx";
import AdminLayout from "./admin/AdminLayout.jsx";
import Dashboard from "./admin/dashboard.jsx";
import AdminHome from "./admin/pages/Home.jsx";
import AdminService from "./admin/pages/Service.jsx";
import AdminProjects from "./admin/pages/Projects.jsx";
import AdminAbout from "./admin/pages/About.jsx";
import AdminContact from "./admin/pages/Contact.jsx";
import AdminMessages from "./admin/pages/Messages.jsx";
import AdminClients from "./admin/pages/Clients.jsx";
import AdminWebsiteStatus from "./admin/pages/WebsiteStatus.jsx";
import AdminColours from "./admin/pages/Colours.jsx";
import AdminLogs from "./admin/pages/Logs.jsx";
import AdminSettings from "./admin/pages/Settings.jsx";
import Login from "./admin/pages/login.jsx";
import ProtectedRoute from "./admin/ProtectedRoute.jsx";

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
        <Route element={<ProtectedRoute />}>
          <Route
            path="/admin"
            element={<AdminLayout />}
          >
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="home" element={<AdminHome />} />
            <Route path="service" element={<AdminService />} />
            <Route path="projects" element={<AdminProjects />} />
            <Route path="about" element={<AdminAbout />} />
            <Route path="contact" element={<AdminContact />} />
            <Route path="messages" element={<AdminMessages />} />
            <Route path="clients" element={<AdminClients />} />
            <Route path="website-status" element={<AdminWebsiteStatus />} />
            <Route path="colours" element={<AdminColours />} />
            <Route path="logs" element={<AdminLogs />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Route>

        <Route path="/admin/login" element={<Login />} />
        <Route path="/login" element={<Navigate to="/admin/login" replace />} />

        <Route
          path="/"
          element={
            <>
              <VisitTracker />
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
              <VisitTracker />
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
              <VisitTracker />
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
              <VisitTracker />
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
              <VisitTracker />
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