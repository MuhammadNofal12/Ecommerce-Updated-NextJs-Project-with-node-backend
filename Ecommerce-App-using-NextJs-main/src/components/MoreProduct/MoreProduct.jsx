"use client";

import "./MoreProduct.css";

import Image from "next/image";

import { useDispatch } from "react-redux";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import {
  FaEye,
  FaShoppingCart,
  FaHeart,
  FaExchangeAlt,
  FaSyncAlt,
} from "react-icons/fa";

import { addToCart } from "@/redux/slices/cartSlice";

import moreProductData from "@/data/moreProductData";

const chunkArray = (array, size) => {
  const chunks = [];

  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }

  return chunks;
};

export default function MoreProduct() {
  const dispatch = useDispatch();

  // 17 products -> 6 + 6 + 5
  const slides = chunkArray(moreProductData, 6);

  const handleAddToCart = (product) => {
    let price = 0;

    if (typeof product.price === "number") {
      price = product.price;
    } else if (typeof product.price === "string") {
      const parsed = Number(product.price.replace(/[^0-9.]/g, ""));
      price = Number.isNaN(parsed) ? 0 : parsed;
    }

    let oldPrice = null;

    if (product.oldPrice !== null && product.oldPrice !== undefined) {
      if (typeof product.oldPrice === "number") {
        oldPrice = product.oldPrice;
      } else if (typeof product.oldPrice === "string") {
        const parsed = Number(product.oldPrice.replace(/[^0-9.]/g, ""));
        oldPrice = Number.isNaN(parsed) ? null : parsed;
      }
    }

    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        image: product.image,
        category: product.category,
        price,
        oldPrice,
        quantity: 1,
      }),
    );
  };

  return (
    <section className="more-product bg-gradient bg-insinde">
      <div className="container container-240">
        {/* =========================
            HEADER
        ========================== */}

        <div className="h-heading">
          <div className="title-icon t-inline">
            <h1>You may like</h1>
          </div>

          <a
            href="#"
            className="btn-morepd"
            onClick={(e) => e.preventDefault()}
          >
            <span>
              <FaSyncAlt />
            </span>
            Refresh for more
          </a>
        </div>

        {/* =========================
            SWIPER
        ========================== */}

        <div className="more-product-slider-wrapper">
          <Swiper
            modules={[Pagination, Autoplay]}
            slidesPerView={1}
            spaceBetween={30}
            loop={false}
            pagination={{
              clickable: true,
            }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            className="more-product-slider swiper-container"
          >
            {slides.map((slide, slideIndex) => (
              <SwiperSlide key={slideIndex}>
                <div className="products-grid">
                  {slide.map((product) => (
                    <div className="product-item" key={product.id}>
                      <div className="product-inner v2">
                        <div className="pd-bd">
                          <div className="flex align-center">
                            {/* PRODUCT IMAGE */}

                            <div className="product-img">
                              {product.sale && (
                                <div className="ribbon-price red v4">
                                  <span>{product.sale}</span>
                                </div>
                              )}

                              <Image
                                src={product.image}
                                alt={product.title}
                                width={139}
                                height={139}
                                className="product-image"
                              />
                            </div>

                            {/* PRODUCT INFO */}

                            <div className="product-info">
                              {product.colors && product.colors.length > 0 && (
                                <div className="color-group">
                                  {product.colors.map((color, index) => (
                                    <span
                                      key={index}
                                      className={`circle ${color}`}
                                    />
                                  ))}
                                </div>
                              )}

                              <p className="product-cate">{product.category}</p>

                              <h3 className="product-title">
                                <a href="#" onClick={(e) => e.preventDefault()}>
                                  {product.title}
                                </a>
                              </h3>

                              <div className="product-bottom v2">
                                <div className="product-price1">
                                  {product.price}
                                </div>

                                <div className="product-bottom-element">
                                  <a
                                    href="#"
                                    className="btn-icon btn-view"
                                    onClick={(e) => e.preventDefault()}
                                  >
                                    <FaEye />
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* HOVER ACTION BUTTONS */}

                          <div className="product-button-group">
                            <button
                              type="button"
                              className="btn-icon"
                              onClick={() => handleAddToCart(product)}
                            >
                              <FaShoppingCart />
                            </button>

                            <a
                              href="#"
                              className="btn-icon"
                              onClick={(e) => e.preventDefault()}
                            >
                              <FaHeart />
                            </a>

                            <a
                              href="#"
                              className="btn-icon"
                              onClick={(e) => e.preventDefault()}
                            >
                              <FaExchangeAlt />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
