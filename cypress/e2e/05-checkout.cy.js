/**
 * Checkout Page E2E Tests
 */

describe('Checkout Page', () => {
  beforeEach(() => {
    cy.clearCart();
    cy.addProductToCart(1);
    cy.visit('/cart');
    cy.get('button').contains('Proceed to Checkout').click();
  });

  it('displays checkout form', () => {
    cy.url().should('include', '/checkout');
    cy.get('.checkout-form').should('exist');
  });

  it('displays order summary', () => {
    cy.get('.order-summary').should('exist');
    cy.get('.order-summary-item').should('have.length.greaterThan', 0);
  });

  it('requires shipping information', () => {
    cy.get('button[type="submit"]').contains('Place Order').click();
    cy.get('.form-error').should('be.visible');
  });

  it('fills in shipping address', () => {
    cy.get('input[name="firstName"]').type('John');
    cy.get('input[name="lastName"]').type('Doe');
    cy.get('input[name="email"]').type('john@example.com');
    cy.get('input[name="address"]').type('123 Main St');
    cy.get('input[name="city"]').type('New York');
    cy.get('input[name="state"]').type('NY');
    cy.get('input[name="zipCode"]').type('10001');
  });

  it('fills in payment information', () => {
    cy.fillCheckoutForm();
    cy.get('input[name="cardNumber"]').type('4111111111111111');
    cy.get('input[name="expiryDate"]').type('12/25');
    cy.get('input[name="cvv"]').type('123');
  });

  it('displays different payment methods', () => {
    cy.get('input[name="paymentMethod"]').should('have.length.greaterThan', 0);
  });

  it('can select different payment method', () => {
    cy.get('input[value="paypal"]').click();
    cy.get('input[value="paypal"]').should('be.checked');
  });

  it('calculates shipping cost correctly', () => {
    cy.get('select[name="shippingMethod"]').select('express');
    cy.get('.shipping-cost').should('contain', '$');
  });

  it('displays order total', () => {
    cy.get('.order-total').should('contain', '$');
  });

  it('validates required fields', () => {
    cy.get('button[type="submit"]').contains('Place Order').click();
    cy.get('.form-error, .invalid').should('have.length.greaterThan', 0);
  });

  it('successfully places order', () => {
    cy.fillCheckoutForm();
    cy.fillPaymentForm();
    cy.get('button[type="submit"]').contains('Place Order').click();
    cy.url().should('include', '/order-confirmation');
  });
});

/**
 * Helper command to fill checkout form
 */
Cypress.Commands.add('fillCheckoutForm', () => {
  cy.get('input[name="firstName"]').type('John');
  cy.get('input[name="lastName"]').type('Doe');
  cy.get('input[name="email"]').type('john@example.com');
  cy.get('input[name="address"]').type('123 Main St');
  cy.get('input[name="city"]').type('New York');
  cy.get('input[name="state"]').type('NY');
  cy.get('input[name="zipCode"]').type('10001');
});

/**
 * Helper command to fill payment form
 */
Cypress.Commands.add('fillPaymentForm', () => {
  cy.get('input[name="cardNumber"]').type('4111111111111111');
  cy.get('input[name="expiryDate"]').type('12/25');
  cy.get('input[name="cvv"]').type('123');
});
