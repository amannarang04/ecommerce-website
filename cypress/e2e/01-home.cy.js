/**
 * Home Page E2E Tests
 */

describe('Home Page', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('displays hero section', () => {
    cy.get('h1').should('contain', 'Welcome to ShopHub');
    cy.get('p').should('contain', 'Discover amazing products');
  });

  it('has shop now button', () => {
    cy.get('a').contains('Shop Now').should('be.visible');
    cy.get('a').contains('Shop Now').click();
    cy.url().should('include', '/products');
  });

  it('displays featured products section', () => {
    cy.get('h2').should('contain', 'Featured Products');
    cy.get('.product-grid').should('exist');
  });

  it('displays features section', () => {
    cy.get('h3').should('contain', 'Fast Shipping');
    cy.get('h3').should('contain', 'Secure Payment');
    cy.get('h3').should('contain', 'Easy Returns');
    cy.get('h3').should('contain', '24/7 Support');
  });

  it('featured products are clickable', () => {
    cy.get('.product-card').first().click();
    cy.url().should('match', /\/products\/\d+/);
  });

  it('displays recently viewed products if available', () => {
    // First, view a product
    cy.get('.product-card').first().click();
    cy.go('back');
    
    // Recently viewed section should appear
    cy.get('h2').should('contain', 'Recently Viewed');
  });
});
