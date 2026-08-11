"use client";

import Image from "next/image";
import Link from "next/link";

import {
  FaShoppingCart,
  FaHeart,
  FaExchangeAlt,
  FaRegEye,
} from "react-icons/fa";

export default function BrandCard({ product }) {
  return (
    <div className="product-item">
      <div className="pd-bd product-inner v2">
        <div className="flex align-center">
          {/* Product Image */}
          <div className="product-img">
            <Link href="#">
              <Image
                src={product.image}
                alt={product.title}
                width={140}
                height={140}
              />
            </Link>
          </div>

          {/* Product Info */}
          <div className="product-info">
            <div className="color-group"></div>

            <div className="element-list element-list-middle">
              <p className="product-cate">{product.category}</p>

              <h3 className="product-title">
                <Link href="#">{product.title}</Link>
              </h3>

              <div className="product-bottom v2">
                <div className="product-price1">
                  <span>{product.price}</span>
                </div>

                <div className="product-bottom-element flex">
                  <Link href="#" className="btn-icon btn-view">
                    <FaRegEye />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hover Buttons */}
        <div className="product-button-group">
          <Link href="#" className="btn-icon">
            <FaShoppingCart />
          </Link>

          <Link href="#" className="btn-icon">
            <FaHeart />
          </Link>

          <Link href="#" className="btn-icon">
            <FaExchangeAlt />
          </Link>
        </div>
      </div>
    </div>
  );
}
