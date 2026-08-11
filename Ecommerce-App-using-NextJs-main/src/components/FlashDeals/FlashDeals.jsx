// "use client";

// import "./FlashDeals.css";
// import Image from "next/image";

// import { Swiper, SwiperSlide } from "swiper/react";
// import { Pagination, Autoplay } from "swiper/modules";

// import "swiper/css";
// import "swiper/css/pagination";

// import FlashDealCard from "./FlashDealCard";
// import { flashDeals } from "@/data/flashDeals";

// export default function FlashDeals() {
//   return (
//     <section className="flash-deals">
//       <div className="container container-240">
//         {/* Section Title */}
//         <div className="title-icon t-column">
//           <div className="t-inside">
//             <Image
//               src="/images/slider/flash-deals.png"
//               alt="Flash Deals"
//               width={60}
//               height={60}
//             />
//           </div>

//           <h1>Flash Deals</h1>
//         </div>

//         {/* Products Slider */}
//         <Swiper
//           modules={[Pagination, Autoplay]}
//           spaceBetween={30}
//           loop={true}
//           autoplay={{
//             delay: 3500,
//             disableOnInteraction: false,
//           }}
//           pagination={{
//             clickable: true,
//           }}
//           breakpoints={{
//             0: {
//               slidesPerView: 1,
//             },
//             768: {
//               slidesPerView: 2,
//             },
//             1200: {
//               slidesPerView: 3,
//             },
//           }}
//           className="flashDealsSwiper"
//         >
//           {flashDeals.map((product) => (
//             <SwiperSlide key={product.id}>
//               <FlashDealCard product={product} />
//             </SwiperSlide>
//           ))}
//         </Swiper>
//       </div>
//     </section>
//   );
// }

// "use client";

// import "./FlashDeals.css";

// import Image from "next/image";

// import { Swiper, SwiperSlide } from "swiper/react";
// import { Pagination, Autoplay } from "swiper/modules";

// import "swiper/css";
// import "swiper/css/pagination";

// import FlashDealCard from "./FlashDealCard";

// import { flashDeals } from "@/data/flashDeals";

// export default function FlashDeals() {
//   return (
//     <section className="flash-deals">
//       <div className="container container-240">
//         {/* SECTION TITLE */}

//         <div className="title-icon t-column">
//           <div className="t-inside">
//             <Image
//               src="/images/slider/flash-deals.png"
//               alt="Flash Deals"
//               width={60}
//               height={60}
//             />
//           </div>

//           <h1>Flash Deals</h1>
//         </div>

//         {/* PRODUCTS SLIDER */}

//         <Swiper
//           modules={[Pagination, Autoplay]}
//           spaceBetween={30}
//           loop={true}
//           autoplay={{
//             delay: 3500,
//             disableOnInteraction: false,
//           }}
//           pagination={{
//             clickable: true,
//           }}
//           breakpoints={{
//             // Mobile
//             0: {
//               slidesPerView: 1,
//             },

//             // Small tablets
//             576: {
//               slidesPerView: 2,
//             },

//             // Desktop
//             992: {
//               slidesPerView: 3,
//             },

//             // Large desktop
//             1200: {
//               slidesPerView: 3,
//             },
//           }}
//           className="flashDealsSwiper"
//         >
//           {flashDeals.map((product) => (
//             <SwiperSlide key={product.id}>
//               <div className="flash-slide-item">
//                 <FlashDealCard product={product} />
//               </div>
//             </SwiperSlide>
//           ))}
//         </Swiper>
//       </div>
//     </section>
//   );
// }

// "use client";

// import "./FlashDeals.css";

// import Image from "next/image";

// import { Swiper, SwiperSlide } from "swiper/react";
// import { Pagination, Autoplay } from "swiper/modules";

// import "swiper/css";
// import "swiper/css/pagination";

// import FlashDealCard from "./FlashDealCard";
// import { useEffect, useState } from "react";
// import { getFlashDeals } from "@/services/api";

// // import { flashDeals } from "@/data/flashDeals";

// export default function FlashDeals() {
//   return (
//     <section className="flash-deals">
//       <div className="container container-240">
//         {/* SECTION TITLE */}

//         <div className="title-icon t-column">
//           <div className="t-inside">
//             <Image
//               src="/images/slider/flash-deals.png"
//               alt="Flash Deals"
//               width={50}
//               height={50}
//             />
//           </div>

//           <h1>Flash Deals</h1>
//         </div>

//         {/* PRODUCTS SLIDER */}

//         <Swiper
//           modules={[Pagination, Autoplay]}
//           className="flashDealsSwiper"
//           spaceBetween={30}
//           slidesPerView={1}
//           loop={flashDeals.length > 3}
//           autoplay={{
//             delay: 3500,
//             disableOnInteraction: false,
//           }}
//           pagination={{
//             clickable: true,
//           }}
//           observer={true}
//           observeParents={true}
//           breakpoints={{
//             0: {
//               slidesPerView: 1,
//               spaceBetween: 20,
//             },

//             576: {
//               slidesPerView: 2,
//               spaceBetween: 25,
//             },

//             992: {
//               slidesPerView: 3,
//               spaceBetween: 30,
//             },

//             1200: {
//               slidesPerView: 3,
//               spaceBetween: 30,
//             },
//           }}
//         >
//           {flashDeals.map((product) => (
//             <SwiperSlide key={product.id}>
//               <div className="flash-slide-item">
//                 <FlashDealCard product={product} />
//               </div>
//             </SwiperSlide>
//           ))}
//         </Swiper>
//       </div>
//     </section>
//   );
// }

//---------------------------------------------------------------------------
// "use client";

// import "./FlashDeals.css";

// import Image from "next/image";

// import { Swiper, SwiperSlide } from "swiper/react";
// import { Pagination, Autoplay } from "swiper/modules";

// import "swiper/css";
// import "swiper/css/pagination";

// import FlashDealCard from "./FlashDealCard";
// import { useEffect, useState } from "react";
// import { getFlashDeals } from "@/services/api";

// export default function FlashDeals() {
//   const [flashDeals, setFlashDeals] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchFlashDeals = async () => {
//       try {
//         setLoading(true);
//         setError("");

//         const data = await getFlashDeals();

//         setFlashDeals(data.products || []);
//       } catch (error) {
//         console.error("Failed to fetch flash deals:", error);

//         setError("Failed to load flash deals.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchFlashDeals();
//   }, []);

//   return (
//     <section className="flash-deals">
//       <div className="container container-240">
//         {/* SECTION TITLE */}

//         <div className="title-icon t-column">
//           <div className="t-inside">
//             <Image
//               src="/images/slider/flash-deals.png"
//               alt="Flash Deals"
//               width={50}
//               height={50}
//             />
//           </div>

//           <h1>Flash Deals</h1>
//         </div>

//         {/* PRODUCTS SLIDER */}

//         {loading ? (
//           <div>Loading flash deals...</div>
//         ) : error ? (
//           <div>{error}</div>
//         ) : (
//           <Swiper
//             modules={[Pagination, Autoplay]}
//             className="flashDealsSwiper"
//             spaceBetween={30}
//             slidesPerView={1}
//             loop={flashDeals.length > 3}
//             autoplay={{
//               delay: 3500,
//               disableOnInteraction: false,
//             }}
//             pagination={{
//               clickable: true,
//             }}
//             observer={true}
//             observeParents={true}
//             breakpoints={{
//               0: {
//                 slidesPerView: 1,
//                 spaceBetween: 20,
//               },

//               576: {
//                 slidesPerView: 2,
//                 spaceBetween: 25,
//               },

//               992: {
//                 slidesPerView: 3,
//                 spaceBetween: 30,
//               },

//               1200: {
//                 slidesPerView: 3,
//                 spaceBetween: 30,
//               },
//             }}
//           >
//             {flashDeals.map((product) => (
//               <SwiperSlide key={product._id}>
//                 <div className="flash-slide-item">
//                   <FlashDealCard product={product} />
//                 </div>
//               </SwiperSlide>
//             ))}
//           </Swiper>
//         )}
//       </div>
//     </section>
//   );
// }

"use client";

import "./FlashDeals.css";

import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import FlashDealCard from "./FlashDealCard";
import { useEffect, useState } from "react";
import { getFlashDeals } from "@/services/api";

export default function FlashDeals() {
  const [flashDeals, setFlashDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFlashDeals = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getFlashDeals();

        // Supports:
        // { products: [...] }
        // or simply [...]
        setFlashDeals(data.products || data || []);
      } catch (error) {
        console.error("Failed to fetch flash deals:", error);

        setError("Failed to load flash deals.");
      } finally {
        setLoading(false);
      }
    };

    fetchFlashDeals();
  }, []);

  return (
    <section className="flash-deals">
      <div className="container container-240">
        {/* SECTION TITLE */}

        <div className="title-icon t-column">
          <div className="t-inside">
            <Image
              src="/images/slider/flash-deals.png"
              alt="Flash Deals"
              width={50}
              height={50}
            />
          </div>

          <h1>Flash Deals</h1>
        </div>

        {/* PRODUCTS SLIDER */}

        {loading ? (
          <div>Loading flash deals...</div>
        ) : error ? (
          <div>{error}</div>
        ) : (
          <Swiper
            modules={[Pagination, Autoplay]}
            className="flashDealsSwiper"
            spaceBetween={30}
            slidesPerView={1}
            loop={flashDeals.length > 3}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
            }}
            observer={true}
            observeParents={true}
            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 20,
              },

              576: {
                slidesPerView: 2,
                spaceBetween: 25,
              },

              992: {
                slidesPerView: 3,
                spaceBetween: 30,
              },

              1200: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
          >
            {flashDeals.map((product) => (
              <SwiperSlide key={product._id}>
                <div className="flash-slide-item">
                  <FlashDealCard product={product} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </section>
  );
}
