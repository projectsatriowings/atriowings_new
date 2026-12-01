import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Capabilities from './components/Capabilities';
import Projects from './components/Projects';
import Process from './components/Process';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  return (
    <div className="page-shell">
      <Navbar />
      <main>
        <Hero />
        <Capabilities />
        <Projects />
        <Process />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
