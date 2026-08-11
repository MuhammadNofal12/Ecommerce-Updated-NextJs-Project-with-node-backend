"use client";

import "./ProductCategories.css";

import CategoryColumn from "./CategoryColumn";
import productCategoriesData from "@/data/productCategoriesData";

export default function ProductCategories() {
  return (
    <section className="e-category">
      <div className="container container-240">
        <div className="category-grid">
          {productCategoriesData.map((category) => (
            <CategoryColumn
              key={category.id}
              title={category.title}
              products={category.products}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
