/**
 * Shopping Cart E2E Tests
 */

describe('Shopping Cart', () => {
  beforeEach(() => {
    cy.clearCart();
    cy.goToProducts();
  });

  it('adds product to cart from products page', () => {
    cy.get('.product-card').first().then(($card) => {
      const productName = cy.wrap($card).find('.product-name').text();
      cy.wrap($card).find('button[class*="cart"]').click();
      cy.get('.Toastify__toast--success').should('contain', 'added to cart');
    });
  });

  it('adds product to cart from product details', () => {
    cy.get('.product-card').first().click();
    cy.get('button').contains('Add to Cart').click();
    cy.get('.Toastify__toast--success').should('be.visible');
  });

  it('displays cart with products', () => {
    cy.get('.product-card').first().click();
    cy.get('button').contains('Add to Cart').click();
    cy.visit('/cart');
    cy.get('.cart-item').should('have.length.greaterThan', 0);
  });

  it('updates product quantity in cart', () => {
    cy.addProductToCart(1);
    cy.visit('/cart');
    
    cy.get('.quantity-input').first().clear().type('2');
    cy.get('.cart-total').should('contain', '$');
  });

  it('removes product from cart', () => {
    cy.addProductToCart(1);
    cy.visit('/cart');
    
    const initialCount = cy.get('.cart-item').then(($items) => $items.length);
    cy.get('button[class*="remove"]').first().click();
    cy.get('.cart-item').should('have.length', initialCount - 1);
  });

  it('displays empty cart message', () => {
    cy.visit('/cart');
    cy.get('p').should('contain', 'Your cart is empty');
  });

  it('shows cart subtotal', () => {
    cy.addProductToCart(1);
    cy.visit('/cart');
    cy.get('.cart-subtotal').should('contain', '$');
  });

  it('shows cart tax and total', () => {
    cy.addProductToCart(1);
    cy.visit('/cart');
    cy.get('.cart-tax').should('contain', '$');
    cy.get('.cart-total').should('contain', '$');
  });

  it('proceeds to checkout from cart', () => {
    cy.addProductToCart(1);
    cy.visit('/cart');
    cy.get('button').contains('Proceed to Checkout').click();
    cy.url().should('include', '/checkout');
  });
});
