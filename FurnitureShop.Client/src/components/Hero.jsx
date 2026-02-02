// src/components/Hero.jsx
import React from 'react';

const Hero = ({
    title = "Không gian sống đẳng cấp",
    subtitle = "Bộ sưu tập mới",
    description = "Khám phá những thiết kế nội thất tinh tế, mang đến sự sang trọng và tiện nghi cho ngôi nhà của bạn.",
    buttonText = "Khám phá ngay",
    buttonLink = "/san-pham",
    imageUrl = "https://images.unsplash.com/photo-1616486338812-3dadae4b4f9d?auto=format&fit=crop&w=1920&q=80"
}) => {
    return (
        <section className="hero">
            <img
                src={imageUrl}
                alt="Hero Background"
                className="hero-image"
            />
            <div className="hero-overlay"></div>
            <div className="container hero-content">
                <span className="hero-subtitle">{subtitle}</span>
                <h1 className="hero-title">{title}</h1>
                <p className="hero-description">{description}</p>
                <a href={buttonLink} className="btn btn-primary">
                    {buttonText}
                </a>
            </div>
        </section>
    );
};

export default Hero;