"use client";

import Image from "next/image";
import "./HomeBanner.css";

const banners = [
  {
    id: 1,
    image:
      "https://res.cloudinary.com/dbu03ffn9/image/upload/v1786370388/h1_b2_bxihzq.jpg",
    title: "The pro stage for your home",
    price: "69.99",
  },
  {
    id: 2,
    image:
      "https://res.cloudinary.com/dbu03ffn9/image/upload/v1786370390/h1_b3_fdtr4a.jpg",
    title: "Smart speaker for music lovers",
    price: "39.99",
  },
];

export default function HomeBanner() {
  return (
    <section className="homepage-banner">
      <div className="container-outer">
        <div className="homepage-banner-grid">
          {banners.map((banner) => (
            <div className="homepage-banner-item" key={banner.id}>
              <div className="banner-card">
                <Image
                  src={banner.image}
                  alt={banner.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="banner-image"
                />

                <div className="banner-content">
                  <p className="banner-name">{banner.title}</p>

                  <p className="banner-price">
                    From <span>${banner.price}</span>
                  </p>

                  <button className="banner-shop-btn">Shop Now →</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
