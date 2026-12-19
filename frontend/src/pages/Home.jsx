import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import Services from '../components/Services/Services';
import Portfolio from '../components/Portfolio/Portfolio';
import Team from '../components/Team/Team';
import './Home.css';

export default function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const target = document.querySelector(hash);
    if (!target) return;

    const rafId = requestAnimationFrame(() => {
      if (window.__lenis) {
        window.__lenis.scrollTo(target, { duration: 1.0 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });

    return () => cancelAnimationFrame(rafId);
  }, [hash]);

  return (
    <div className="home-page">
      <Navbar />
      <main className="home-main">
        <Hero />
        <Services />
        <Portfolio />
        <Team />
      </main>
    </div>
  );
}
