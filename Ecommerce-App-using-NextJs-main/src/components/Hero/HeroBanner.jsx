"use client";

import Image from "next/image";
import { sideBanners } from "@/data/heroData";

export default function HeroBanner() {
  const banner = sideBanners[0];

  return (
    <div className="hero-banner-card">
      {/* Background Image */}
      <div className="hero-banner-image">
        <Image
          src={banner.image}
          alt={banner.title}
          fill
          priority
          sizes="290px"
        />
      </div>

      {/* Content */}
      <div className="hero-banner-content">
        <span className="banner-subtitle">{banner.subtitle}</span>

        <h3 className="banner-title">{banner.title}</h3>

        <button className="banner-btn">{banner.button}</button>
      </div>
    </div>
  );
}
