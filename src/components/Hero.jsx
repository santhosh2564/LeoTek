import React from 'react';
import '../styles/Hero.css';

const Hero = () => {
    return (
        <section className="hero" id="home">
            <div className="hero-overlay"></div>
            <div className="container hero-content">
                <h1>Empowering Your World with Sustainable Energy</h1>
                <p>Leading provider of Lithium Batteries, Solar Solutions, and Advanced Security Systems.</p>
                <div className="hero-buttons">
                    <a href="#products" className="btn btn-primary">Explore Products</a>
                    <a href="#contact" className="btn btn-secondary">Contact Us</a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
