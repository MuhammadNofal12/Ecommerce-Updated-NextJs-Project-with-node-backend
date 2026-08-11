// import Image from "next/image";
// import ProductCard from "./ProductCard";
// import "./ProductShowcase.css";

// const products = [
//   {
//     id: 1,
//     image: "/images/product/sound3.jpg",
//     category: "Audio Speakers",
//     title: "Harman Kardon Onyx Studio",
//     price: "$1,215.00",
//     reviews: "(896 reviews)",
//   },
//   {
//     id: 2,
//     image: "/images/product/pd3.jpg",
//     category: "Audio Speakers",
//     title: "HP 22er 21.5-inch LED",
//     price: "$1,450.00",
//     oldPrice: "$1,215.00",
//     discount: "-30%",
//     reviews: "(896 reviews)",
//   },
//   {
//     id: 3,
//     image: "/images/product/samsung3.jpg",
//     category: "Cell Phones & Accessories",
//     title: "Harman Kardon Onyx Studio",
//     price: "$1,215.00",
//     reviews: "(896 reviews)",
//   },
//   {
//     id: 4,
//     image: "/images/product/pd4.jpg",
//     category: "Camera & Photo",
//     title: "Harman Kardon Onyx Studio",
//     price: "$1,215.00",
//     reviews: "(896 reviews)",
//     colors: ["black", "skyblue", "pink"],
//   },
//   {
//     id: 5,
//     image: "/images/product/macbook2.jpg",
//     category: "Audio Speakers",
//     title: "Harman Kardon Onyx Studio",
//     price: "$1,215.00",
//     reviews: "(896 reviews)",
//   },
//   {
//     id: 6,
//     image: "/images/product/sound.jpg",
//     category: "Audio Speakers",
//     title: "Harman Kardon Onyx Studio",
//     price: "$1,215.00",
//     reviews: "(896 reviews)",
//     colors: ["black", "red", "gray"],
//   },
// ];

// export default function ProductShowcase() {
//   return (
//     <section className="product-showcase">
//       <div className="container container-240">
//         {/* Tabs */}
//         <ul className="product-tab-sw">
//           <li className="active">
//             <a href="#">Best Seller</a>
//           </li>

//           <li>
//             <a href="#">New Arrivals</a>
//           </li>

//           <li>
//             <a href="#">Featured Products</a>
//           </li>
//         </ul>

//         {/* Products */}
//         <div className="product-grid">
//           {products.map((product) => (
//             <ProductCard key={product.id} product={product} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// import ProductCard from "./ProductCard";
// import "./ProductShowcase.css";
// import products from "@/data/products";

// export default function ProductShowcase() {
//   return (
//     <section className="product-showcase">
//       <div className="container container-240">
//         {/* Tabs */}
//         <ul className="product-tab-sw">
//           <li className="active">
//             <a href="#">Best Seller</a>
//           </li>

//           <li>
//             <a href="#">New Arrivals</a>
//           </li>

//           <li>
//             <a href="#">Featured Products</a>
//           </li>
//         </ul>

//         {/* Products */}
//         <div className="product-grid">
//           {products.map((product) => (
//             <ProductCard key={product.id} product={product} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// "use client";

// import { useState } from "react";
// import ProductCard from "./ProductCard";
// import "./ProductShowcase.css";
// import { products } from "@/data/products";

// export default function ProductShowcase() {
//   const [activeTab, setActiveTab] = useState("best");

//   const filteredProducts = products.filter(
//     (product) => product.type === activeTab,
//   );

//   return (
//     <section className="product-showcase">
//       <div className="container container-240">
//         {/* Tabs */}
//         <ul className="product-tab-sw">
//           <li className={activeTab === "best" ? "active" : ""}>
//             <button type="button" onClick={() => setActiveTab("best")}>
//               Best Seller
//             </button>
//           </li>

//           <li className={activeTab === "new" ? "active" : ""}>
//             <button type="button" onClick={() => setActiveTab("new")}>
//               New Arrivals
//             </button>
//           </li>

//           <li className={activeTab === "featured" ? "active" : ""}>
//             <button type="button" onClick={() => setActiveTab("featured")}>
//               Featured Products
//             </button>
//           </li>
//         </ul>

//         {/* Products */}
//         <div className="product-grid">
//           {filteredProducts.map((product) => (
//             <ProductCard key={product.id} product={product} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";
import "./ProductShowcase.css";
import products from "@/data/products";

export default function ProductShowcase() {
  const [activeTab, setActiveTab] = useState("best");

  let displayProducts = [...products];

  if (activeTab === "new") {
    displayProducts = [
      products[3],
      products[4],
      products[5],
      products[0],
      products[1],
      products[2],
      products[6],
      products[7],
    ];
  }

  if (activeTab === "featured") {
    displayProducts = [
      products[6],
      products[7],
      products[2],
      products[3],
      products[4],
      products[5],
      products[0],
      products[1],
    ];
  }

  return (
    <section className="product-showcase">
      <div className="container container-240">
        {/* Tabs */}
        <ul className="product-tab-sw">
          <li className={activeTab === "best" ? "active" : ""}>
            <button type="button" onClick={() => setActiveTab("best")}>
              Best Seller
            </button>
          </li>

          <li className={activeTab === "new" ? "active" : ""}>
            <button type="button" onClick={() => setActiveTab("new")}>
              New Arrivals
            </button>
          </li>

          <li className={activeTab === "featured" ? "active" : ""}>
            <button type="button" onClick={() => setActiveTab("featured")}>
              Featured Products
            </button>
          </li>
        </ul>

        {/* Products */}
        <div className="product-grid">
          {displayProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
