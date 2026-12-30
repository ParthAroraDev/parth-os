import PhotoGallery from './components/PhotoGallery';
import { usePortfolioMotion } from './motion/usePortfolioMotion';
import SceneLayer from './three/SceneLayer';
import Navigation from './components/layout/Navigation';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Journey from './sections/Journey';
import Contact from './sections/Contact';
import Footer from './components/layout/Footer';
import { useLayoutEffect } from "react";
import { mountInteractions } from "./legacy/interactions";

export default function App() {
  useLayoutEffect(mountInteractions, []);
  usePortfolioMotion();
  return (
    <PhotoGallery>
      <Navigation />
      <SceneLayer />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </PhotoGallery>
  );
}
