"use client";

import Image from "next/image";
import { useDispatch } from "react-redux";

import { addToCart } from "@/redux/slices/cartSlice";

export default function CategoryItem({ product }) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        image: product.image,
        category: product.category,
        price: Number(product.price.replace("$", "")),
        quantity: 1,
      }),
    );
  };

  return (
    <div className="cate-item">
      {/* Product Image */}
      <div className="product-img">
        <a href={product.link || "#"}>
          <Image
            src={product.image}
            alt={product.title}
            width={90}
            height={90}
          />
        </a>
      </div>

      {/* Product Info */}
      <div className="product-info">
        <h3 className="product-title">
          <a href={product.link || "#"}>{product.title}</a>
        </h3>

        <div className="product-pricev2">
          <span>{product.price}</span>
        </div>

        <button
          type="button"
          className="category-cart-btn"
          onClick={handleAddToCart}
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
}
