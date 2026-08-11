// // "use client";

// // import { useState } from "react";
// // import Image from "next/image";

// // import "./BestSeller.css";
// // import FeaturedProduct from "./FeaturedProduct";
// // import SmallProductCard from "./SmallProductCard";
// // import bestSellerProducts from "@/data/bestSellerProducts";

// // const tabs = [
// //   { id: "tv", label: "TV & Video" },
// //   { id: "audio", label: "Audio & Theater" },
// //   { id: "camera", label: "Camera, Photo & Video" },
// //   { id: "phone", label: "Cell Phones & Accessories" },
// //   { id: "headphone", label: "Headphones" },
// // ];

// // export default function BestSeller() {
// //   const [activeTab, setActiveTab] = useState("tv");

// //   const products = bestSellerProducts[activeTab];

// //   return (
// //     <section className="bestseller2">
// //       <div className="container container-240">
// //         {/* Heading */}
// //         <div className="h-heading">
// //           <div className="title-icon t-inline">
// //             <Image
// //               src="/images/iconbs.png"
// //               alt="Best Sellers"
// //               width={28}
// //               height={28}
// //             />

// //             <h2>Best Sellers</h2>
// //           </div>

// //           <ul className="product-tab-sw2">
// //             {tabs.map((tab) => (
// //               <li key={tab.id} className={activeTab === tab.id ? "active" : ""}>
// //                 <button type="button" onClick={() => setActiveTab(tab.id)}>
// //                   {tab.label}
// //                 </button>
// //               </li>
// //             ))}
// //           </ul>
// //         </div>

// //         {/* Main Layout */}
// //         <div className="bestseller-layout">
// //           {/* LEFT BIG PRODUCT */}
// //           <div className="left-column">
// //             <FeaturedProduct product={products[0]} />
// //           </div>

// //           {/* RIGHT SIDE */}
// //           <div className="right-column">
// //             {/* Top Large Product */}
// //             <div className="right-top">
// //               <SmallProductCard product={products[1]} />
// //             </div>

// //             {/* Bottom Two Products */}
// //             <div className="right-bottom">
// //               <SmallProductCard product={products[2]} />
// //               <SmallProductCard product={products[3]} />
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// "use client";

// import { useState } from "react";
// import Image from "next/image";

// import "./BestSeller.css";
// import FeaturedProduct from "./FeaturedProduct";
// import SmallProductCard from "./SmallProductCard";
// import bestSellerProducts from "@/data/bestSellerProducts";

// const tabs = [
//   { id: "tv", label: "TV & Video" },
//   { id: "audio", label: "Audio & Theater" },
//   { id: "camera", label: "Camera, Photo & Video" },
//   { id: "phones", label: "Cell Phones & Accessories" },
//   { id: "headphones", label: "Headphones" },
// ];

// export default function BestSeller() {
//   const [activeTab, setActiveTab] = useState("tv");

//   const currentCategory = bestSellerProducts[activeTab];

//   return (
//     <section className="bestseller2">
//       <div className="container container-240">
//         {/* Heading */}
//         <div className="h-heading">
//           <div className="title-icon t-inline">
//             <Image
//               src="/images/iconbs.png"
//               alt="Best Sellers"
//               width={28}
//               height={28}
//             />
//             <h2>Best Sellers</h2>
//           </div>

//           <ul className="product-tab-sw2">
//             {tabs.map((tab) => (
//               <li key={tab.id} className={activeTab === tab.id ? "active" : ""}>
//                 <button type="button" onClick={() => setActiveTab(tab.id)}>
//                   {tab.label}
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Main Layout */}
//         <div className="bestseller-layout">
//           {/* Left Featured Product */}
//           <div className="left-column">
//             <FeaturedProduct product={currentCategory.featured} />
//           </div>

//           {/* Right Products */}
//           <div className="right-column">
//             <div className="right-top">
//               <SmallProductCard product={currentCategory.products[0]} />
//             </div>

//             <div className="right-bottom">
//               <SmallProductCard product={currentCategory.products[1]} />
//               <SmallProductCard product={currentCategory.products[2]} />
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import { useState } from "react";
import Image from "next/image";

import "./BestSeller.css";
import FeaturedProduct from "./FeaturedProduct";
import SmallProductCard from "./SmallProductCard";
import bestSellerProducts from "@/data/bestSellerProducts";

const tabs = [
  { id: "tv", label: "TV & Video" },
  { id: "audio", label: "Audio & Theater" },
  { id: "camera", label: "Camera, Photo & Video" },
  { id: "phones", label: "Cell Phones & Accessories" },
  { id: "headphones", label: "Headphones" },
];

export default function BestSeller() {
  const [activeTab, setActiveTab] = useState("tv");

  const currentCategory = bestSellerProducts[activeTab];

  return (
    <section className="bestseller2">
      <div className="container container-240">
        {/* ================= Heading ================= */}
        <div className="h-heading">
          <div className="title-icon t-inline">
            <Image
              src="/images/slider/iconbs.png"
              alt="Best Sellers"
              width={28}
              height={28}
              priority
            />

            <h2>Best Sellers</h2>
          </div>

          <ul className="product-tab-sw2">
            {tabs.map((tab) => (
              <li key={tab.id} className={activeTab === tab.id ? "active" : ""}>
                <button type="button" onClick={() => setActiveTab(tab.id)}>
                  {tab.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* ================= Layout ================= */}
        <div className="bestseller-layout">
          {/* LEFT : Featured Product */}
          <div className="left-column">
            <FeaturedProduct product={currentCategory.featured} />
          </div>

          {/* RIGHT */}
          <div className="right-column">
            {/* Product 2 (Large Right Card) */}
            <div className="right-top">
              <SmallProductCard
                product={currentCategory.products[0]}
                topProduct={true}
              />
            </div>

            {/* Products 3 & 4 */}
            <div className="right-bottom">
              <SmallProductCard product={currentCategory.products[1]} />

              <SmallProductCard product={currentCategory.products[2]} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
