
// src/App.jsx
import { useEffect, useState } from 'react';
import logo from './assets/logo.jpg';
import broilers from './assets/broilers.jpg';
import eggs from './assets/eggs.jpg';
import fishFarm from './assets/fish-farm.jpg';
import fishSmoking from './assets/fish-smoking.jpg';

{/* <img src={logo} alt="Nnamani Farm Ventures" />
<img src={broilers} alt="Broilers" />
<img src={eggs} alt="Eggs" />
<img src={fishFarm} alt="Fish Farm" />
<img src={fishSmoking} alt="Fish Smoking" /> */}

export default function App() {
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 18) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, []);

  return (
    <div className="app">
      {/* NAV */}
      <header className="nav">
        <div className="logo">
          <img src={logo} alt="Nnamani Farm Ventures" />
          <span>Nnamani Farm Ventures</span>
        </div>
        <nav>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#products">Farm Products</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-text">
          <h1>{greeting}, welcome to Nnamani Farm Ventures</h1>
          <p>Growing food responsibly, nurturing communities, and building a sustainable future.</p>
          <a href="#contact" className="btn">Contact Us</a>
        </div>
        <img src={fishFarm} alt="Farm view" className="hero-img" />
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <h2>About Us</h2>
        <p>
          Nnamani Farm Ventures is a proudly Nigerian agricultural enterprise dedicated to sustainable food production, farmer training, and agribusiness development.
        </p>
      </section>

      {/* SERVICES */}
      <section id="services" className="section services">
        <h2>Our Services</h2>
        <div className="cards">
          <div className="card">
            <h3>Crop Production</h3>
            <p>High-quality crops grown sustainably for local and international markets.</p>
          </div>
          <div className="card">
            <h3>Farmer Training</h3>
            <p>Empowering farmers with modern skills and sustainable practices.</p>
          </div>
          <div className="card">
            <h3>Agro-Consulting</h3>
            <p>Expert advice and guidance for agricultural projects and businesses.</p>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="section products">
        <h2>Farm Products</h2>
        <div className="grid"> {[broilers, eggs, fishFarm, fishSmoking].map((img, idx) => (
         <div className="product-card" key={idx}>
         <img src={img} alt={`Product ${idx + 1}`} />
         </div>
         ))}
       </div>
     </section>

      {/* CONTACT */}
      <section id="contact" className="section contact">
        <h2>Contact Us</h2>
        <iframe src="https://docs.google.com/forms/d/e/1FAIpQLScDuy22JxPz2rsUdgRLLyNPouCX45psVGgqOMsgiGRNV0KpxQ/viewform?embedded=true" title="Contact Form" className="contact-form"></iframe>
        <div className="social">
          <a href="#">Facebook</a>
          <a href="#">Instagram</a>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <p>© {new Date().getFullYear()} Nnamani Farm Ventures. All rights reserved.</p>
      </footer>
    </div>
  );
}
