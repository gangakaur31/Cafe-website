import './Hero.css';
import bgImage from '../assets/cafe_hero_bg.png';

const Hero = () => {
  return (
    <header className="hero">
      <div className="hero-bg" style={{ backgroundImage: `url(${bgImage})` }}></div>
      <div className="hero-overlay"></div>
      <div className="hero-content animate-in">
        <h1>Lumina</h1>
        <p>A brilliant awakening to the senses.</p>
        <a href="#menu" className="hero-btn">Explore Sublimity</a>
      </div>
    </header>
  );
};

export default Hero;
