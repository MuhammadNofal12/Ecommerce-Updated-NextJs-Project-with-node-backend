// import Image from "next/image";
// import Link from "next/link";

// export default function ProductCard({ product }) {
//   return (
//     <div className="release-card">
//       <div className="release-card-inner">
//         {/* Sale Badge */}
//         {product.sale && <span className="sale-badge">-{product.sale}%</span>}

//         {/* Product Image */}
//         <div className="release-image">
//           <Link href="#">
//             <Image
//               src={product.image}
//               alt={product.title}
//               width={260}
//               height={260}
//               className="product-image"
//             />
//           </Link>
//         </div>

//         {/* Product Info */}
//         <div className="release-info">
//           <p className="release-category">{product.category}</p>

//           <h3 className="release-title">
//             <Link href="#">{product.title}</Link>
//           </h3>

//           {/* Rating */}
//           <div className="release-rating">
//             {[...Array(5)].map((_, index) => (
//               <span key={index}>★</span>
//             ))}
//           </div>

//           {/* Price */}
//           <div className="release-bottom">
//             <div className="release-price">
//               <span className="current-price">{product.price}</span>

//               {product.oldPrice && (
//                 <span className="old-price">{product.oldPrice}</span>
//               )}
//             </div>

//             {/* View Icon */}
//             <Link href="#" className="view-btn">
//               <span className="icon-eye"></span>
//             </Link>
//           </div>
//         </div>

//         {/* Hover Buttons */}
//         <div className="release-actions">
//           <Link href="#" className="action-btn">
//             <span className="icon-cart"></span>
//           </Link>

//           <Link href="#" className="action-btn">
//             <span className="icon-heart"></span>
//           </Link>

//           <Link href="#" className="action-btn">
//             <span className="icon-compare"></span>
//           </Link>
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
        discount: product.sale || "",
        quantity: 1,
      }),
    );
  };

  return (
    <div className="release-card">
      <div className="release-card-inner">
        {product.sale && <span className="sale-badge">{product.sale}</span>}

        {/* Product Image */}
        <div className="release-image">
          <Link href="#">
            {product.image && (
              <Image
                src={product.image}
                alt={product.title || "Product"}
                width={260}
                height={260}
                className="product-image"
              />
            )}
          </Link>
        </div>

        {/* Product Info */}
        <div className="release-info">
          <p className="release-category">{product.category}</p>

          <h3 className="release-title">
            <Link href="#">{product.title}</Link>
          </h3>

          <div className="release-rating">
            {[...Array(5)].map((_, index) => (
              <span key={index}>★</span>
            ))}
          </div>

          <div className="release-bottom">
            <div className="release-price">
              <span className="current-price">{product.price}</span>

              {product.oldPrice && (
                <span className="old-price">{product.oldPrice}</span>
              )}
            </div>

            <Link href="#" className="view-btn" aria-label="Quick View">
              <span className="icon-eye"></span>
            </Link>
          </div>
        </div>

        {/* Hover Actions */}
        <div className="release-actions">
          <button
            type="button"
            className="action-btn"
            onClick={handleAddToCart}
            aria-label="Add to Cart"
          >
            <span className="icon-cart"></span>
          </button>

          <Link href="#" className="action-btn" aria-label="Add to Wishlist">
            <span className="icon-heart"></span>
          </Link>

          <Link href="#" className="action-btn" aria-label="Compare Product">
            <span className="icon-compare"></span>
          </Link>
        </div>
      </div>
    </div>
  );
}
