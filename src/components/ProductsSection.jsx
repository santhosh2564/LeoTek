import React from 'react';
import ProductCard from './ProductCard';
import '../styles/Products.css';

import productPlaceholder from '../assets/product-placeholder.jpg';
import lithiumBatteryImg from '../assets/lithium-battery.png';
import solarPowerPlantImg from '../assets/solar-power-plant.jpg';
import solarWaterHeaterImg from '../assets/solar-water-heater.jpg';
import solarStreetLightImg from '../assets/solar-street-light.jpg';
import greenHouseSystemImg from '../assets/green-house-system.jpg';
import cctvSystemImg from '../assets/cctv-system.png';
import upsInverterBatteryImg from '../assets/ups-inverter-battery.png';

const products = [
    {
        id: 1,
        name: 'Lithium Battery',
        description: 'High-performance lithium batteries for long-lasting power storage. Ideal for solar applications and backup power.',
        image: lithiumBatteryImg,
        features: ['High Energy Density', 'Long Cycle Life', 'Fast Charging']
    },
    {
        id: 2,
        name: 'Solar Power Plant',
        description: 'Complete solar power plant solutions for residential and commercial use. Generate your own clean energy.',
        image: solarPowerPlantImg,
        features: ['Grid-tied & Off-grid', 'High Efficiency Panels', 'Remote Monitoring']
    },
    {
        id: 3,
        name: 'Solar Water Heater',
        description: 'Eco-friendly water heating systems powered by the sun. Save on electricity bills while enjoying hot water.',
        image: solarWaterHeaterImg,
        features: ['ETC & FPC Types', 'All-weather Performance', 'Durable Tank']
    },
    {
        id: 4,
        name: 'Solar Street Light',
        description: 'Automatic solar street lights for efficient outdoor lighting. Perfect for streets, gardens, and pathways.',
        image: solarStreetLightImg,
        features: ['Automatic Dusk-to-Dawn', 'Motion Sensor', 'Waterproof IP65']
    },
    {
        id: 5,
        name: 'Green House System',
        description: 'Advanced greenhouse systems for optimal plant growth. Control temperature, humidity, and irrigation.',
        image: greenHouseSystemImg,
        features: ['Climate Control', 'Automated Irrigation', 'UV Protection']
    },
    {
        id: 6,
        name: 'CCTV System',
        description: 'Comprehensive security surveillance systems for home and business. Monitor your property 24/7.',
        image: cctvSystemImg,
        features: ['HD Recording', 'Remote Access', 'Night Vision']
    },
    {
        id: 7,
        name: 'UPS Inverter Battery',
        description: 'Reliable UPS and inverter batteries for uninterrupted power supply. Keep your devices running during outages.',
        image: upsInverterBatteryImg,
        features: ['Low Maintenance', 'Quick Recharge', 'Extended Warranty']
    }
];

const ProductsSection = () => {
    return (
        <section className="products-section" id="products">
            <div className="container">
                <div className="section-header">
                    <h2>Our Solutions</h2>
                    <p>Explore our range of renewable energy and security products designed for efficiency and reliability.</p>
                </div>
                <div className="products-grid">
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductsSection;
