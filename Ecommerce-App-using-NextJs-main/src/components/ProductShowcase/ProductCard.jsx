"use client";

import Image from "next/image";
import Link from "next/link";

import { useDispatch } from "react-redux";

import { addToCart } from "@/redux/slices/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        image: product.image,
        category: product.category,

        price: Number(product.price.replace("$", "")),
        oldPrice: product.oldPrice
          ? Number(product.oldPrice.replace("$", ""))
          : null,

        discount: product.discount,

        quantity: 1,
      }),
    );
  };

  return (
    <div className="product-item">
      <div className="product-inner">
        {/* Product Image */}

        <div className="product-img">
          <Link href="#">
            <Image
              src={product.image}
              alt={product.title}
              width={260}
              height={260}
              className="img-responsive"
            />
          </Link>

          {product.discount && (
            <div className="ribbon-price v31 red">
              <span>{product.discount}</span>
            </div>
          )}
        </div>

        {/* Product Info */}

        <div className="product-info">
          {/* Colors */}

          {product.colors && (
            <div className="color-group">
              {product.colors.map((color, index) => (
                <span key={index} className={`circle ${color}`}></span>
              ))}
            </div>
          )}

          {/* Description */}

          <div className="element-list element-list-left">
            <ul className="desc-list">
              {product.description?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Rating */}

          <div className="product-rating bd-rating">
            <div className="stars">
              {[...Array(5)].map((_, index) => (
                <span key={index} className="star"></span>
              ))}
            </div>

            <div className="number-rating">{product.reviews}</div>
          </div>

          {/* Category */}

          <p className="product-cate">{product.category}</p>

          {/* Title */}

          <h3 className="product-title">
            <Link href="#">{product.title}</Link>
          </h3>

          {/* Price */}

          <div className="product-bottom">
            <div className="product-price1">
              <span className={product.oldPrice ? "red" : ""}>
                {product.price}
              </span>

              {product.oldPrice && (
                <span className="old">{product.oldPrice}</span>
              )}
            </div>

            <Link
              href="#"
              className="btn-icon btn-view"
              aria-label="Quick View"
            >
              <span className="icon-bg icon-view"></span>
            </Link>
          </div>

          {/* Hover Buttons */}

          <div className="product-button-group">
            <button
              type="button"
              className="btn-icon"
              aria-label="Add to Cart"
              onClick={handleAddToCart}
            >
              <span className="icon-bg icon-cart"></span>
            </button>

            <Link href="/wishlist" className="btn-icon" aria-label="Wishlist">
              <span className="icon-bg icon-wishlist"></span>
            </Link>

            <Link href="#" className="btn-icon" aria-label="Compare">
              <span className="icon-bg icon-compare"></span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
