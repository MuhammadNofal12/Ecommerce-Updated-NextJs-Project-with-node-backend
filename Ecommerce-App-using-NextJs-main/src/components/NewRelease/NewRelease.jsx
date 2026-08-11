// "use client";

// import { useState } from "react";
// import Image from "next/image";

// import "./NewRelease.css";

// import ProductTabs from "./ProductTabs";
// import Slider from "./Slider";

// import newReleaseProducts from "@/data/newReleaseProducts";

// const tabs = [
//   {
//     id: "tv",
//     label: "TV & Video",
//   },
//   {
//     id: "audio",
//     label: "Audio & Theater",
//   },
//   {
//     id: "camera",
//     label: "Camera, Photo & Video",
//   },
//   {
//     id: "phones",
//     label: "Cell Phones & Accessories",
//   },
//   {
//     id: "headphones",
//     label: "Headphones",
//   },
// ];

// export default function NewRelease() {
//   const [activeTab, setActiveTab] = useState("tv");

//   const currentProducts = newReleaseProducts[activeTab] || [];

//   return (
//     <section className="new-release">
//       <div className="container container-240">
//         {/* Heading */}
//         <div className="release-heading">
//           <Image
//             src="/images/slider/real.png"
//             alt="New Releases"
//             width={34}
//             height={34}
//           />

//           <h2>New Releases</h2>
//         </div>

//         {/* Category Tabs */}
//         <ProductTabs
//           tabs={tabs}
//           activeTab={activeTab}
//           setActiveTab={setActiveTab}
//         />

//         {/* Product Slider */}
//         <Slider products={currentProducts} />
//       </div>
//     </section>
//   );
// }

"use client";

import { useMemo, useState } from "react";
import Image from "next/image";

import "./NewRelease.css";

import ProductTabs from "./ProductTabs";
import Slider from "./Slider";

import newReleaseProducts from "@/data/newReleaseProducts";

const tabs = [
  {
    id: "tv",
    label: "TV & Video",
  },
  {
    id: "audio",
    label: "Audio & Theater",
  },
  {
    id: "camera",
    label: "Camera, Photo & Video",
  },
  {
    id: "phones",
    label: "Cell Phones & Accessories",
  },
  {
    id: "headphones",
    label: "Headphones",
  },
];

export default function NewRelease() {
  const [activeTab, setActiveTab] = useState("tv");

  // Create lookup table: {1: product1, 2: product2, ...}
  const productMap = useMemo(() => {
    return Object.fromEntries(
      newReleaseProducts.products.map((product) => [product.id, product]),
    );
  }, []);

  // Convert product IDs into full product objects
  const currentProducts = useMemo(() => {
    return (newReleaseProducts[activeTab] || [])
      .map((id) => productMap[id])
      .filter(Boolean);
  }, [activeTab, productMap]);

  return (
    <section className="new-release">
      <div className="container container-240">
        {/* Heading */}
        <div className="release-heading">
          <div className="release-icon">
            <Image
              src="/images/slider/real.png"
              alt="New Releases"
              width={34}
              height={34}
            />
          </div>

          <h2>New Releases</h2>
        </div>

        {/* Category Tabs */}
        <ProductTabs
          tabs={tabs}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {/* Product Slider */}
        <Slider products={currentProducts} />
      </div>
    </section>
  );
}
