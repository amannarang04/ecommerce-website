/**
 * Product Details Page E2E Tests
 */

describe('Product Details Page', () => {
  beforeEach(() => {
    cy.goToProducts();
    cy.get('.product-card').first().click();
  });

  it('displays product information', () => {
    cy.get('h1').should('exist');
    cy.get('.price').should('contain', '$');
    cy.get('.rating').should('exist');
  });

  it('displays product image carousel', () => {
    cy.get('.carousel-image').should('be.visible');
    cy.get('.carousel-nav').should('exist');
  });

  it('navigates images in carousel', () => {
    cy.get('.carousel-next').click();
    cy.get('.carousel-image').should('be.visible');
  });

  it('displays product description', () => {
    cy.get('.product-description').should('exist');
    cy.get('.product-description').should('not.be.empty');
  });

  it('displays product specifications', () => {
    cy.get('.specifications').should('exist');
    cy.get('.specs-item').should('have.length.greaterThan', 0);
  });

  it('displays product reviews', () => {
    cy.get('.reviews-section').should('exist');
    cy.get('.review-item').should('have.length.greaterThan', 0);
  });

  it('displays related products', () => {
    cy.get('.related-products').should('exist');
    cy.get('.related-products .product-card').should('have.length.greaterThan', 0);
  });

  it('can add to cart from product details', () => {
    cy.get('button').contains('Add to Cart').click();
    cy.get('.Toastify__toast--success').should('contain', 'added to cart');
  });

  it('can add to wishlist from product details', () => {
    cy.get('button[class*="wishlist"]').click();
    cy.get('.Toastify__toast--success').should('contain', 'wishlist');
  });

  it('displays quantity selector', () => {
    cy.get('.quantity-selector').should('exist');
    cy.get('.quantity-increase').should('exist');
    cy.get('.quantity-decrease').should('exist');
  });

  it('displays breadcrumb navigation', () => {
    cy.get('.breadcrumbs').should('exist');
    cy.get('.breadcrumb-item').should('have.length.greaterThan', 0);
  });

  it('breadcrumbs are clickable', () => {
    cy.get('.breadcrumb-item').first().click();
    cy.url().should('include', '/products');
  });

  it('displays quick view from related products', () => {
    cy.get('.related-products .quick-view-btn').first().click();
    cy.get('.modal').should('be.visible');
  });
});
