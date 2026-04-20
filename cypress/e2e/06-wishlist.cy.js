/**
 * Wishlist Page E2E Tests
 */

describe('Wishlist Page', () => {
  beforeEach(() => {
    cy.clearCart();
    cy.goToProducts();
  });

  it('displays wishlist page', () => {
    cy.visit('/wishlist');
    cy.get('h1').should('contain', 'Wishlist');
  });

  it('adds product to wishlist', () => {
    cy.get('.product-card').first().then(($card) => {
      cy.wrap($card).find('button[class*="wishlist"]').click();
      cy.get('.Toastify__toast--success').should('contain', 'wishlist');
    });
  });

  it('displays wishlist items', () => {
    cy.get('.product-card').first().then(($card) => {
      cy.wrap($card).find('button[class*="wishlist"]').click();
    });
    cy.visit('/wishlist');
    cy.get('.wishlist-item').should('have.length.greaterThan', 0);
  });

  it('removes product from wishlist', () => {
    cy.addProductToWishlist(1);
    cy.visit('/wishlist');
    
    const initialCount = cy.get('.wishlist-item').then(($items) => $items.length);
    cy.get('button[class*="remove"]').first().click();
    cy.get('.wishlist-item').should('have.length', initialCount - 1);
  });

  it('displays empty wishlist message', () => {
    cy.visit('/wishlist');
    cy.get('p').should('contain', 'Your wishlist is empty');
  });

  it('adds wishlist item to cart', () => {
    cy.addProductToWishlist(1);
    cy.visit('/wishlist');
    cy.get('button').contains('Add to Cart').first().click();
    cy.get('.Toastify__toast--success').should('contain', 'cart');
  });

  it('shares wishlist (if feature exists)', () => {
    cy.addProductToWishlist(1);
    cy.visit('/wishlist');
    cy.get('button[class*="share"]').should('exist');
  });

  it('displays product details in wishlist', () => {
    cy.addProductToWishlist(1);
    cy.visit('/wishlist');
    cy.get('.wishlist-item').first().then(($item) => {
      cy.wrap($item).should('contain', '$');
      cy.wrap($item).find('img').should('exist');
    });
  });

  it('links to product details from wishlist', () => {
    cy.addProductToWishlist(1);
    cy.visit('/wishlist');
    cy.get('.wishlist-item-name').first().click();
    cy.url().should('match', /\/products\/\d+/);
  });
});

/**
 * Helper command to add product to wishlist
 */
Cypress.Commands.add('addProductToWishlist', (productId) => {
  cy.visit(`/products/${productId}`);
  cy.get('button[class*="wishlist"]').click();
  cy.get('.Toastify__toast--success').should('contain', 'wishlist');
});
