"use client";

import Image from "next/image";
import { IoArrowForward } from "react-icons/io5";

import "./ShopByBrand.css";

import BrandCard from "./BrandCard";
import shopByBrandData from "@/data/shopByBrandData";

export default function ShopByBrand() {
  return (
    <section className="shop-brand">
      <div className="container container-240">
        {/* Heading */}
        <div className="sb-heading">
          <div className="sb-title">
            <Image
              src={shopByBrandData.heading.icon}
              alt={shopByBrandData.heading.title}
              width={36}
              height={36}
            />

            <h2>{shopByBrandData.heading.title}</h2>
          </div>

          <a href={shopByBrandData.heading.buttonLink} className="sb-more">
            {shopByBrandData.heading.buttonText}
            <IoArrowForward />
          </a>
        </div>

        {/* Brand Logos */}
        <div className="brand-logos">
          {shopByBrandData.brands.map((brand) => (
            <div key={brand.id} className="brand-logo">
              <Image
                src={brand.image}
                alt={`Brand ${brand.id}`}
                width={130}
                height={60}
              />
            </div>
          ))}
        </div>

        {/* About Brand */}
        <div className="brand-content">
          {/* Left Side */}
          <div className="brand-info-card">
            <Image
              src={shopByBrandData.featuredBrand.logo}
              alt="Featured Brand"
              width={180}
              height={80}
            />

            <p>{shopByBrandData.featuredBrand.description}</p>

            <a
              href={shopByBrandData.featuredBrand.buttonLink}
              className="brand-btn"
            >
              {shopByBrandData.featuredBrand.buttonText}
              <IoArrowForward />
            </a>
          </div>

          {/* Right Side */}
          <div className="brand-products">
            {shopByBrandData.products.map((product) => (
              <BrandCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
