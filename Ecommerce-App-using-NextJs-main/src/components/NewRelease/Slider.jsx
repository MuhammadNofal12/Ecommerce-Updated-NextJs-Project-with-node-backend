// "use client";

// import { Swiper, SwiperSlide } from "swiper/react";
// import { Pagination } from "swiper/modules";

// import "swiper/css";
// import "swiper/css/pagination";

// import ProductCard from "./ProductCard";

// export default function Slider({ products }) {
//   // Split products into groups of 4
//   const slides = [];

//   for (let i = 0; i < products.length; i += 4) {
//     slides.push(products.slice(i, i + 4));
//   }

//   return (
//     <div className="new-release-slider">
//       <Swiper
//         modules={[Pagination]}
//         slidesPerView={1}
//         spaceBetween={0}
//         pagination={{
//           clickable: true,
//         }}
//         speed={700}
//       >
//         {slides.map((group, index) => (
//           <SwiperSlide key={index}>
//             <div className="release-grid">
//               {group.map((product) => (
//                 <ProductCard key={product.id} product={product} />
//               ))}
//             </div>
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// }

"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import ProductCard from "./ProductCard";

export default function Slider({ products = [] }) {
  // Split into slides of 4 products
  const slides = [];

  for (let i = 0; i < products.length; i += 4) {
    slides.push(products.slice(i, i + 4));
  }

  return (
    <div className="new-release-slider">
      <Swiper
        modules={[Pagination]}
        slidesPerView={1}
        spaceBetween={0}
        pagination={{ clickable: true }}
        speed={700}
      >
        {slides.map((group, slideIndex) => (
          <SwiperSlide key={`slide-${slideIndex}`}>
            <div className="release-grid">
              {group.map((product) =>
                product ? (
                  <ProductCard key={product.id} product={product} />
                ) : null,
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
