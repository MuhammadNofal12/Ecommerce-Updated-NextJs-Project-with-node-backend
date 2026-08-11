// "use client";

// import Image from "next/image";
// import Link from "next/link";

// export default function FeaturedProduct({ product }) {
//   return (
//     <div className="featured-product product-item">
//       <div className="product-inner featured-inner">
//         <div className="product-img featured-img">
//           <Link href="#">
//             <Image
//               src={product.image}
//               alt={product.title}
//               width={420}
//               height={420}
//               priority
//             />
//           </Link>
//         </div>

//         <div className="product-info">
//           {/* Colors */}
//           <div className="color-group">
//             {product.colors?.map((color, index) => (
//               <span key={index} className={`circle ${color}`}></span>
//             ))}
//           </div>

//           {/* Category */}
//           <p className="product-cate">{product.category}</p>

//           {/* Title */}
//           <h3 className="product-title">
//             <Link href="#">{product.title}</Link>
//           </h3>

//           {/* Price */}
//           <div className="product-bottom">
//             <div className="product-price">
//               <span className={product.oldPrice ? "red" : ""}>
//                 {product.price}
//               </span>

//               {product.oldPrice && (
//                 <span className="old">{product.oldPrice}</span>
//               )}
//             </div>

//             <Link href="#" className="btn-icon btn-view">
//               <span className="icon-bg icon-view"></span>
//             </Link>
//           </div>

//           {/* Hover Icons */}
//           <div className="product-button-group">
//             <Link href="#" className="btn-icon">
//               <span className="icon-bg icon-cart"></span>
//             </Link>

//             <Link href="#" className="btn-icon">
//               <span className="icon-bg icon-wishlist"></span>
//             </Link>

//             <Link href="#" className="btn-icon">
//               <span className="icon-bg icon-compare"></span>
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import Image from "next/image";
import Link from "next/link";
import { useDispatch } from "react-redux";

import { addToCart } from "@/redux/slices/cartSlice";

export default function FeaturedProduct({ product }) {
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
    <div className="product-item featured-product">
      <div className="product-inner featured-inner">
        {/* Product Image */}
        <div className="product-img featured-img">
          <Link href="#">
            <Image
              src={product.image}
              alt={product.title}
              width={632}
              height={905}
              priority
              className="product-image"
            />
          </Link>
        </div>

        {/* Product Info */}
        <div className="product-info">
          {/* Colors */}
          {product.colors?.length > 0 && (
            <div className="color-group">
              {product.colors.map((color) => (
                <span key={color} className={`circle ${color}`}></span>
              ))}
            </div>
          )}

          {/* Rating */}
          <div className="product-rating">
            <div className="stars">
              {[...Array(5)].map((_, index) => (
                <span key={index} className="star">
                  ★
                </span>
              ))}
            </div>

            <span className="number-rating">
              {product.reviews || "(896 reviews)"}
            </span>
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

            <Link href="#" className="btn-icon btn-view">
              <span className="icon-bg icon-view"></span>
            </Link>
          </div>

          {/* Hover Buttons */}
          <div className="product-button-group">
            <button
              type="button"
              className="btn-icon"
              onClick={handleAddToCart}
              aria-label="Add to Cart"
            >
              <span className="icon-bg icon-cart"></span>
            </button>

            <Link href="#" className="btn-icon">
              <span className="icon-bg icon-wishlist"></span>
            </Link>

            <Link href="#" className="btn-icon">
              <span className="icon-bg icon-compare"></span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
