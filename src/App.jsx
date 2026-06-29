import { useState, useEffect } from 'react';
import SmoothScroll from './components/layout/SmoothScroll';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Experience from './components/sections/Experience';
import FeaturedProject from './components/sections/FeaturedProject';
import LearningTimeline from './components/sections/LearningTimeline';
import CodeAnimation from './components/sections/CodeAnimation';
import Statistics from './components/sections/Statistics';
import Services from './components/sections/Services';
import Contact from './components/sections/Contact';
import Loader from './components/ui/Loader';
import BackgroundPattern from './components/ui/BackgroundPattern';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // All initialization code goes HERE
    console.log("App initialized");
    
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []); // ← IMPORTANT: Empty array for one-time load

  if (loading) {
    return <Loader />;
  }

  return (
    <SmoothScroll>
      <BackgroundPattern />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <FeaturedProject />
        <LearningTimeline />
        <CodeAnimation />
        <Statistics />
        <Services />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}

export default App;
