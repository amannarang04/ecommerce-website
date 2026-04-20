import React from 'react';
import ProductCard from './ProductCard';
import '../styles/RelatedProducts.css';

const RelatedProducts = ({ products, currentProductId, currentCategory }) => {
  if (!products || products.length === 0) {
    return null;
  }

  const related = products
    .filter(
      (p) =>
        p.category === currentCategory &&
        p.id !== currentProductId
    )
    .slice(0, 4);

  if (related.length === 0) {
    return null;
  }

  return (
    <section className="related-products">
      <div className="container">
        <h3>Related Products</h3>
        <div className="related-grid">
          {related.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default RelatedProducts;
