"use client";

import Image from "next/image";
import "./ShippingPromo.css";

import shippingPromoData from "@/data/shippingPromoData";

export default function ShippingPromo() {
  const { image, title, buttonText, buttonLink } = shippingPromoData;

  return (
    <section className="shipping-promo-section">
      <div className="container container-240">
        <div className="shipping-promo image-bd effect-img">
          <a href={buttonLink}>
            <Image
              src={image}
              alt={title}
              width={1430}
              height={360}
              className="shipping-promo-image"
            />
          </a>

          <div className="shipping-promo-content">
            <p>{title}</p>

            <a href={buttonLink} className="shipping-promo-btn">
              {buttonText}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
