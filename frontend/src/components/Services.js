import React from 'react';
import { motion } from 'framer-motion';

const Services = () => {
    const services = [
        {
            title: 'Farm-to-Door Delivery',
            icon: '🚚',
            description: 'We skip the warehouse. Our "Harvest-to-Door" logistics ensure that fruits are picked at peak ripeness and delivered to you within 24 hours of harvest.'
        },
        {
            title: 'Custom Gift Baskets',
            icon: '🎁',
            description: 'From corporate gifting to personal celebrations, our expert florists and fruit handlers curate stunning, edible arrangements tailored to your dietary needs.'
        },
        {
            title: 'Subscription Boxes',
            icon: '♻️',
            description: 'Never run out of health. Join our Weekly Wellness club for a revolving selection of seasonal superfruits delivered automatically to your doorstep.'
        },
        {
            title: 'Organic Consulting',
            icon: '📖',
            description: 'Want to grow your own? We offer consultation services for small-scale organic gardening and pest management solutions for home orchards.'
        },
    ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="page"
        >
            <div className="services-header">
                <h1>Beyond Just Fruit</h1>
                <p>We provide a comprehensive organic ecosystem for a healthier lifestyle.</p>
            </div>

            <div className="services-grid">
                {services.map((service, index) => (
                    <motion.div
                        key={index}
                        className="service-card-premium"
                        whileHover={{ y: -10 }}
                    >
                        <div className="service-icon-box">{service.icon}</div>
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default Services;
