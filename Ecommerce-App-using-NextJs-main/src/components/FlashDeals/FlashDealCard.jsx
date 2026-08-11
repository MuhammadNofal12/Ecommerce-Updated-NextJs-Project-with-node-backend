// "use client";

// import Image from "next/image";
// import Countdown from "./Countdown";

// export default function FlashDealCard({ product }) {
//   return (
//     <div className="product-countd pd-bd product-inner">
//       <div className="product-item-countd">
//         {/* Product Image */}
//         <div className="product-head product-img">
//           <a href="#">
//             <Image
//               src={product.image}
//               alt={product.title}
//               width={350}
//               height={350}
//               className="flash-product-image"
//             />
//           </a>

//           {product.discount && (
//             <div className="ribbon-price v3 red">
//               <span>{product.discount}</span>
//             </div>
//           )}
//         </div>

//         {/* Product Info */}
//         <div className="product-info">
//           <p className="product-cate text-center">{product.category}</p>

//           {/* Price */}
//           <div className="product-price thin-price v3">
//             <span className="red">{product.price}</span>

//             <span className="old">{product.oldPrice}</span>
//           </div>

//           {/* Title */}
//           <h3 className="product-title text-center v2">
//             <a href="#">{product.title}</a>
//           </h3>

//           {/* Progress */}
//           <div className="deal-progress">
//             <div className="deal-stock">
//               <span className="stock-sold">
//                 {product.sold}% already claimed
//               </span>

//               <span className="stock-available">
//                 Available:
//                 <strong>{product.available}</strong>
//               </span>
//             </div>

//             <div className="progress">
//               <span
//                 className="progress-bar"
//                 style={{
//                   width: `${product.progress}%`,
//                 }}
//               />
//             </div>
//           </div>

//           {/* Countdown */}
//           <div className="time-cound">
//             <p className="text-center">Deal ends in :</p>

//             <Countdown />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// "use client";

// import Image from "next/image";
// import { useDispatch } from "react-redux";

// import Countdown from "./Countdown";

// import { addToCart } from "@/redux/slices/cartSlice";

// export default function FlashDealCard({ product }) {
//   const dispatch = useDispatch();

//   const handleAddToCart = () => {
//     dispatch(
//       addToCart({
//         id: product.id,
//         title: product.title,
//         image: product.image,
//         category: product.category,

//         // Save numeric prices in Redux
//         price: Number(product.price.replace("$", "")),
//         oldPrice: Number(product.oldPrice.replace("$", "")),

//         discount: product.discount,
//         sold: product.sold,
//         available: product.available,
//         progress: product.progress,

//         quantity: 1,
//       }),
//     );
//   };

//   return (
//     <div className="product-countd pd-bd product-inner">
//       <div className="product-item-countd">
//         {/* Product Image */}

//         <div className="product-head product-img">
//           <a href="#">
//             <Image
//               src={product.image}
//               alt={product.title}
//               width={320}
//               height={320}
//               className="flash-product-image"
//             />
//           </a>

//           {product.discount && (
//             <div className="ribbon-price v3 red">
//               <span>{product.discount}</span>
//             </div>
//           )}
//         </div>

//         {/* Product Info */}

//         <div className="product-info">
//           <p className="product-cate text-center">{product.category}</p>

//           {/* Price */}

//           <div className="product-price thin-price v3">
//             <span className="red">{product.price}</span>

//             <span className="old">{product.oldPrice}</span>
//           </div>

//           {/* Title */}

//           <h3 className="product-title text-center v2">
//             <a href="#">{product.title}</a>
//           </h3>

//           {/* Deal Progress */}

//           <div className="deal-progress">
//             <div className="deal-stock">
//               <span className="stock-sold">
//                 {product.sold}% already claimed
//               </span>

//               <span className="stock-available">
//                 Available:
//                 <strong>{product.available}</strong>
//               </span>
//             </div>

//             <div className="progress">
//               <span
//                 className="progress-bar"
//                 style={{
//                   width: `${product.progress}%`,
//                 }}
//               />
//             </div>
//           </div>

//           {/* Countdown */}

//           <div className="time-cound">
//             <p className="text-center">Deal ends in :</p>

//             <Countdown />
//           </div>

//           {/* Add To Cart */}

//           <button
//             type="button"
//             className="flash-cart-btn"
//             onClick={handleAddToCart}
//           >
//             Add To Cart
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

//-------------------------------------------------------------------------
"use client";

import Image from "next/image";
import { useDispatch } from "react-redux";

import Countdown from "./Countdown";

import { addToCart } from "@/redux/slices/cartSlice";

export default function FlashDealCard({ product }) {
  const dispatch = useDispatch();

  // Get the first image from MongoDB
  const productImage = product?.images?.[0]?.url || "";

  // MongoDB product name
  const productTitle = product?.name || "";

  // MongoDB prices
  const currentPrice = Number(product?.price || 0);
  const originalPrice = Number(product?.originalPrice || 0);

  // Calculate available stock
  const stock = Number(product?.stock || 0);

  // Claimed amount from MongoDB
  const claimed = Number(product?.claimed || 0);

  // Calculate progress percentage
  const progress =
    stock > 0 ? Math.min(Math.round((claimed / stock) * 100), 100) : 0;

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: product?._id,
        title: productTitle,
        image: productImage,
        category: product?.category || "",

        // Save numeric prices in Redux
        price: currentPrice,
        oldPrice: originalPrice,

        discount: product?.discount || 0,
        sold: claimed,
        available: Math.max(stock - claimed, 0),
        progress,

        quantity: 1,
      }),
    );
  };

  return (
    <div className="product-countd pd-bd product-inner">
      <div className="product-item-countd">
        {/* Product Image */}

        <div className="product-head product-img">
          <a href="#">
            {productImage ? (
              <Image
                src={productImage}
                alt={productTitle || "Product image"}
                width={320}
                height={320}
                className="flash-product-image"
              />
            ) : (
              <div
                className="flash-product-image"
                style={{
                  width: "320px",
                  height: "320px",
                }}
              />
            )}
          </a>

          {product?.discount && (
            <div className="ribbon-price v3 red">
              <span>{product.discount}%</span>
            </div>
          )}
        </div>

        {/* Product Info */}

        <div className="product-info">
          <p className="product-cate text-center">{product?.category || ""}</p>

          {/* Price */}

          <div className="product-price thin-price v3">
            <span className="red">${currentPrice}</span>

            {originalPrice > 0 && <span className="old">${originalPrice}</span>}
          </div>

          {/* Title */}

          <h3 className="product-title text-center v2">
            <a href="#">{productTitle}</a>
          </h3>

          {/* Deal Progress */}

          <div className="deal-progress">
            <div className="deal-stock">
              <span className="stock-sold">{claimed}% already claimed</span>

              <span className="stock-available">
                Available:
                <strong>{Math.max(stock - claimed, 0)}</strong>
              </span>
            </div>

            <div className="progress">
              <span
                className="progress-bar"
                style={{
                  width: `${progress}%`,
                }}
              />
            </div>
          </div>

          {/* Countdown */}

          <div className="time-cound">
            <p className="text-center">Deal ends in :</p>

            <Countdown />
          </div>

          {/* Add To Cart */}

          <button
            type="button"
            className="flash-cart-btn"
            onClick={handleAddToCart}
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
}
