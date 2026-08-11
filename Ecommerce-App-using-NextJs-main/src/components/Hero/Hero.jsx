"use client";

import HeroSlider from "./HeroSlider";
import HeroBanner from "./HeroBanner";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-wrapper">
        {/* Left - Main Slider */}
        <div className="hero-slider-area">
          <HeroSlider />
        </div>

        {/* Right - Two Small Banners */}
        <div className="hero-banner-area">
          <HeroBanner />
        </div>
      </div>
    </section>
  );
}
