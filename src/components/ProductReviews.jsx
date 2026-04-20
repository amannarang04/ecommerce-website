import React from 'react';
import '../styles/ProductReviews.css';

const ProductReviews = ({ product }) => {
  // Fake reviews based on product rating
  const generateReviews = () => {
    const reviews = [
      {
        id: 1,
        author: 'John Doe',
        rating: 5,
        title: 'Excellent Product!',
        text: 'This product exceeded my expectations. Great quality and fast delivery.',
      },
      {
        id: 2,
        author: 'Jane Smith',
        rating: 4,
        title: 'Very Good',
        text: 'Good product, minor packaging issue but the item is perfect.',
      },
      {
        id: 3,
        author: 'Mike Johnson',
        rating: 5,
        title: 'Highly Recommended',
        text: 'Best purchase I made this month. Highly recommended to everyone.',
      },
    ];

    return reviews;
  };

  const reviews = generateReviews();
  const avgRating = product.rating?.rate || 4;
  const totalReviews = product.rating?.count || 250;

  return (
    <section className="product-reviews">
      <h3>Customer Reviews</h3>

      <div className="reviews-summary">
        <div className="rating-summary">
          <div className="average-rating">
            <span className="rating-number">{avgRating}</span>
            <div className="rating-stars">⭐⭐⭐⭐</div>
            <p className="reviews-count">{totalReviews} reviews</p>
          </div>

          <div className="rating-bars">
            {[5, 4, 3, 2, 1].map((stars) => (
              <div key={stars} className="rating-bar">
                <span className="stars-label">
                  {stars}
                  <span className="filled-star">★</span>
                </span>
                <div className="bar">
                  <div
                    className="bar-fill"
                    style={{ width: `${(Math.random() * 100 + 20).toFixed(0)}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="reviews-list">
        {reviews.map((review) => (
          <div key={review.id} className="review-item">
            <div className="review-header">
              <div className="reviewer-info">
                <span className="reviewer-name">{review.author}</span>
                <span className="review-date">1 day ago</span>
              </div>
              <span className="review-rating">
                {'⭐'.repeat(review.rating)}
              </span>
            </div>
            <h5 className="review-title">{review.title}</h5>
            <p className="review-text">{review.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductReviews;
