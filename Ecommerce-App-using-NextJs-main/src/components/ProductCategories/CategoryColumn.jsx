"use client";

import CategoryItem from "./CategoryItem";

export default function CategoryColumn({ title, products }) {
  return (
    <div className="category-column">
      <h2 className="cate-title">{title}</h2>

      <div className="category-list">
        {products.map((product) => (
          <CategoryItem key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
