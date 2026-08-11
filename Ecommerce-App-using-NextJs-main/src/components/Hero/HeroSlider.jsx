"use client";

import { heroSlides } from "@/data/heroData";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function HeroSlider() {
  return (
    <Swiper
      modules={[Pagination, Navigation, Autoplay]}
      slidesPerView={1}
      loop={true}
      speed={800}
      autoplay={{
        delay: 4000,
        disableOnInteraction: false,
      }}
      navigation={true}
      pagination={{
        clickable: true,
      }}
      className="hero-slider"
    >
      {heroSlides.map((slide) => (
        <SwiperSlide key={slide.id}>
          <div
            className="hero-slide"
            style={{
              backgroundImage: `url(${slide.background})`,
            }}
          >
            <div className="hero-overlay">
              <div className="hero-content">
                <span className="hero-subtitle">{slide.subtitle}</span>

                <h2 className="hero-title">{slide.title}</h2>

                <button className="hero-btn">{slide.button}</button>
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
