import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import Services from '../components/Services/Services';
import Portfolio from '../components/Portfolio/Portfolio';
import WhyChooseUs from '../components/WhyChooseUs/WhyChooseUs';
import Team from '../components/Team/Team';
import Reviews from '../components/Reviews/Reviews';
import FAQ from '../components/FAQ/FAQ';
import HalftoneWordmarkFooter from '../components/Footer/HalftoneWordmarkFooter';
import './Home.css';

export default function Home() {
  return (
    <div className="home-page">
      <Navbar />
      <main className="home-main">
        <Hero />
        <Services />
        <Portfolio />
        <WhyChooseUs />
        <Team />
        <Reviews />
        <FAQ />
      </main>
      <HalftoneWordmarkFooter />
    </div>
  );
}
