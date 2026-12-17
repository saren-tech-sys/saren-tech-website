import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import Services from '../components/Services/Services';
import Portfolio from '../components/Portfolio/Portfolio';
import Team from '../components/Team/Team';
import './Home.css';

export default function Home() {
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
