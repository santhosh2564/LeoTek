import React, { useState } from 'react';
import '../styles/Contact.css';

const ContactSection = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        product: '',
        message: ''
    });

    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Basic validation
        if (!formData.name || !formData.phone || !formData.message) {
            setStatus('error');
            return;
        }

        // Simulate submission
        console.log('Form submitted:', formData);
        setStatus('success');
        setFormData({
            name: '',
            phone: '',
            product: '',
            message: ''
        });

        setTimeout(() => setStatus(''), 5000);
    };

    return (
        <section className="contact-section" id="contact">
            <div className="container">
                <div className="section-header">
                    <h2>Contact Us</h2>
                    <p>Get in touch with us for inquiries, orders, or support.</p>
                </div>

                <div className="contact-grid">
                    <div className="contact-info">
                        <div className="info-card">
                            <h3>Head Office</h3>
                            <p>1/135, New Street, Mel Velam,<br />Sholingar TK, Ranipet - 632501</p>
                            <div className="map-placeholder">
                                <span>Map Placeholder: Ranipet Location</span>
                            </div>
                        </div>

                        <div className="info-card">
                            <h3>Branch Office</h3>
                            <p>No 83, Kalpudur, (Nayara Petrol Pump Opposite),<br />Chittoor main road, Katpadi, Vellore - 632007</p>
                            <div className="map-container">
                                <iframe
                                    src="https://maps.google.com/maps?q=No%2083%2C%20Kalpudur%2C%20Chittoor%20main%20road%2C%20Katpadi%2C%20Vellore&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                    width="100%"
                                    height="200"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Branch Office Map"
                                ></iframe>
                                <div style={{ marginTop: '10px', textAlign: 'center' }}>
                                    <a
                                        href="https://maps.app.goo.gl/92L2e4UTvYi3A3DfA"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{ color: 'var(--color-primary)', textDecoration: 'none', fontWeight: '500' }}
                                    >
                                        View on Google Maps
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="contact-details">
                            <div className="detail-item">
                                <strong>Phone:</strong>
                                <p>
                                    <a href="tel:6385303912">6385303912</a><br />
                                    <a href="tel:6383281613">6383281613</a>
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form-container">
                        <h3>Send us a Message</h3>
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="name">Name *</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="phone">Phone Number *</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="product">Product of Interest</label>
                                <select
                                    id="product"
                                    name="product"
                                    value={formData.product}
                                    onChange={handleChange}
                                >
                                    <option value="">Select a product...</option>
                                    <option value="Lithium Battery">Lithium Battery</option>
                                    <option value="Solar Power Plant">Solar Power Plant</option>
                                    <option value="Solar Water Heater">Solar Water Heater</option>
                                    <option value="Solar Street Light">Solar Street Light</option>
                                    <option value="Green House System">Green House System</option>
                                    <option value="CCTV System">CCTV System</option>
                                    <option value="UPS Inverter Battery">UPS Inverter Battery</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Message *</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="5"
                                    required
                                ></textarea>
                            </div>

                            <button type="submit" className="btn btn-primary submit-btn">Send Message</button>

                            {status === 'success' && <div className="status-msg success">Message sent successfully!</div>}
                            {status === 'error' && <div className="status-msg error">Please fill in all required fields.</div>}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
