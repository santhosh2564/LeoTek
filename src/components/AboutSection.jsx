import React from 'react';
import aboutImage from '../assets/about-contact-image.png';
import '../styles/About.css';

const AboutSection = () => {
    return (
        <section className="about-section" id="about">
            <div className="container">
                <div className="about-content">
                    <div className="about-text">
                        <h2>About LeoTek</h2>
                        <p className="mission">Driving the future with sustainable energy and advanced security solutions.</p>
                        <p>
                            At LeoTek, we are committed to providing top-tier renewable energy products and state-of-the-art security systems.
                            With years of experience in the industry, we help homes and businesses transition to green energy while ensuring
                            their safety with our cutting-edge CCTV and monitoring solutions.
                        </p>
                        <div className="stats">
                            <div className="stat-item">
                                <span className="stat-number">5+</span>
                                <span className="stat-label">Years Experience</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">100+</span>
                                <span className="stat-label">Projects Completed</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">100%</span>
                                <span className="stat-label">Customer Satisfaction</span>
                            </div>
                        </div>
                    </div>
                    <div className="about-image">
                        <img src={aboutImage} alt="About LeoTek" className="about-img-content" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
