/**
 * Cypress Support File
 * Contains helper functions and setup
 */

// Import commands
import './commands';

// Disable uncaught exception handler for tests
Cypress.on('uncaught:exception', (err, runnable) => {
  // Return false to prevent Cypress from failing the test
  return false;
});

/**
 * Helper function to clear localStorage
 */
Cypress.Commands.add('clearCart', () => {
  cy.window().then((win) => {
    win.localStorage.clear();
  });
});

/**
 * Helper function to login (if needed in future)
 */
Cypress.Commands.add('login', (email, password) => {
  cy.visit('/login');
  cy.get('input[type="email"]').type(email);
  cy.get('input[type="password"]').type(password);
  cy.get('button[type="submit"]').click();
  cy.url().should('not.include', '/login');
});

/**
 * Helper to add product to cart
 */
Cypress.Commands.add('addProductToCart', (productId) => {
  cy.visit(`/products/${productId}`);
  cy.get('button').contains('Add to Cart').click();
  cy.get('.Toastify__toast--success').should('be.visible');
});

/**
 * Helper to navigate to products page
 */
Cypress.Commands.add('goToProducts', () => {
  cy.visit('/products');
  cy.get('h1').should('contain', 'Our Products');
});
