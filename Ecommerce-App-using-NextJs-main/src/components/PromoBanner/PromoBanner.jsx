"use client";

import Image from "next/image";
import Link from "next/link";

import "./PromoBanner.css";
import promoBannerData from "@/data/promoBannerData";

export default function PromoBanner() {
  return (
    <section className="homepage-banner">
      <div className="container container-240">
        <div className="promo-banner-grid">
          {promoBannerData.map((banner) => (
            <div className="promo-banner-item" key={banner.id}>
              <div className="banner-img banner-img2">
                <Link href={banner.link} className="banner-image-link">
                  <Image
                    src={banner.image}
                    alt={banner.title}
                    width={450}
                    height={270}
                    className="banner-image"
                    sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
                  />
                </Link>

                <div className="h-banner-content v2">
                  <p className="content-name">{banner.title}</p>

                  <p className="content-price">
                    From <span className="red">{banner.price}</span>
                  </p>

                  <Link href={banner.link} className="btn-banner">
                    Shop Now
                    <span className="banner-arrow">→</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
