import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useProductById, useProducts } from '../hooks/useProducts';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { FiArrowLeft, FiShoppingCart, FiHeart, FiCheck } from 'react-icons/fi';
import { formatPrice } from '../utils/helpers';
import Breadcrumbs from '../components/Breadcrumbs';
import ProductImageCarousel from '../components/ProductImageCarousel';
import ProductReviews from '../components/ProductReviews';
import RelatedProducts from '../components/RelatedProducts';
import '../styles/ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { product, loading, error } = useProductById(id);
  const { products } = useProducts();
  const { addToCart, addToRecentProducts } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  React.useEffect(() => {
    if (product) {
      addToRecentProducts(product);
    }
  }, [product, addToRecentProducts]);

  if (loading) {
    return <div className="loading">Loading product details...</div>;
  }

  if (error || !product) {
    return (
      <div className="error-container">
        <p>Product not found</p>
        <button onClick={() => navigate('/products')}>Back to Products</button>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);
  const inStock = Math.random() > 0.2;

  const handleAddToCart = () => {
    if (inStock) {
      for (let i = 0; i < quantity; i++) {
        addToCart(product);
      }
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    }
  };

  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value) || 1;
    setQuantity(Math.max(1, value));
  };

  // Get related products
  const relatedProducts = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  );

  return (
    <div className="product-details-page">
      <div className="container">
        {/* Breadcrumbs Navigation */}
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Products', href: '/products' },
            { label: product.category, href: `/products?category=${product.category}` },
            { label: product.title },
          ]}
        />

        <button onClick={() => navigate(-1)} className="back-btn">
          <FiArrowLeft /> Back
        </button>

        <div className="product-details-wrapper">
          {/* Product Image Carousel */}
          <div className="product-details-image">
            <ProductImageCarousel
              images={[product.image, product.image, product.image]}
              productTitle={product.title}
            />
            {!inStock && <div className="stock-overlay">Out of Stock</div>}
          </div>

          {/* Product Info */}
          <div className="product-details-info">
            <h1>{product.title}</h1>

            <div className="product-details-rating">
              <div className="stars">
                {'⭐'.repeat(Math.round(product.rating?.rate || 0))}
              </div>
              <span>{product.rating?.rate || 'N/A'} out of 5</span>
              <span>({product.rating?.count || 0} reviews)</span>
            </div>

            <p className="product-details-category">
              Category: <strong>{product.category}</strong>
            </p>

            <div className="product-details-price">
              <h2>{formatPrice(product.price)}</h2>
            </div>

            <p className="product-details-description">
              {product.description}
            </p>

            {/* Stock Status */}
            <div className={`stock-status ${inStock ? 'in-stock' : 'out-of-stock'}`}>
              <span>{inStock ? '✓ In Stock' : '✗ Out of Stock'}</span>
            </div>

            {/* Quantity Selector */}
            <div className="product-details-quantity">
              <label htmlFor="quantity">Quantity:</label>
              <div className="quantity-input">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="qty-btn"
                >
                  −
                </button>
                <input
                  id="quantity"
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={handleQuantityChange}
                  disabled={!inStock}
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="qty-btn"
                  disabled={!inStock}
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="product-details-actions">
              <button
                onClick={handleAddToCart}
                className={`add-to-cart-btn ${addedToCart ? 'success' : ''} ${!inStock ? 'disabled' : ''}`}
                disabled={!inStock}
              >
                {addedToCart ? (
                  <>
                    <FiCheck /> Added to Cart
                  </>
                ) : (
                  <>
                    <FiShoppingCart /> {inStock ? 'Add to Cart' : 'Out of Stock'}
                  </>
                )}
              </button>
              <button
                onClick={handleWishlistToggle}
                className={`wishlist-btn ${inWishlist ? 'active' : ''}`}
              >
                <FiHeart /> {inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
              </button>
            </div>

            {/* Additional Info */}
            <div className="product-details-info-box">
              <h3>Shipping Information</h3>
              <ul>
                <li>✓ Free shipping on orders over $100</li>
                <li>✓ Express delivery available</li>
                <li>✓ 30-day return policy</li>
                <li>✓ Secure payment</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Product Reviews */}
        <section className="product-reviews-section">
          <ProductReviews product={product} />
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="related-products-section">
            <RelatedProducts 
              products={relatedProducts} 
              currentProductId={product.id}
              currentCategory={product.category}
            />
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
