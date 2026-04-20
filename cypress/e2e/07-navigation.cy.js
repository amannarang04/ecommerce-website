/**
 * Navigation E2E Tests
 */

describe('Navigation & Navbar', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('displays navbar', () => {
    cy.get('nav').should('exist');
    cy.get('.navbar-brand').should('contain', 'ShopHub');
  });

  it('has link to home', () => {
    cy.get('a').contains('Home').click();
    cy.url().should('equal', 'http://localhost:3000/');
  });

  it('has link to products', () => {
    cy.get('a').contains('Products').click();
    cy.url().should('include', '/products');
  });

  it('displays cart icon in navbar', () => {
    cy.get('.cart-icon').should('exist');
  });

  it('displays wishlist icon in navbar', () => {
    cy.get('.wishlist-icon').should('exist');
  });

  it('cart icon shows item count', () => {
    cy.goToProducts();
    cy.get('.product-card').first().find('button[class*="cart"]').click();
    cy.get('.cart-count').should('contain', '1');
  });

  it('wishlist icon shows item count', () => {
    cy.goToProducts();
    cy.get('.product-card').first().find('button[class*="wishlist"]').click();
    cy.get('.wishlist-count').should('contain', '1');
  });

  it('clicking cart icon navigates to cart', () => {
    cy.get('.cart-icon').click();
    cy.url().should('include', '/cart');
  });

  it('clicking wishlist icon navigates to wishlist', () => {
    cy.get('.wishlist-icon').click();
    cy.url().should('include', '/wishlist');
  });

  it('search bar is functional', () => {
    cy.get('input[placeholder*="Search"]').type('phone');
    cy.get('button[type="submit"]').contains('Search').click();
    cy.url().should('include', '/products');
    cy.get('.product-card').should('exist');
  });

  it('has mobile menu', () => {
    cy.viewport('iphone-x');
    cy.get('.hamburger-menu').should('exist');
    cy.get('.hamburger-menu').click();
    cy.get('.mobile-menu').should('be.visible');
  });

  it('mobile menu has all navigation links', () => {
    cy.viewport('iphone-x');
    cy.get('.hamburger-menu').click();
    cy.get('.mobile-menu a').should('contain', 'Home');
    cy.get('.mobile-menu a').should('contain', 'Products');
    cy.get('.mobile-menu a').should('contain', 'Cart');
    cy.get('.mobile-menu a').should('contain', 'Wishlist');
  });

  it('closes mobile menu when clicking a link', () => {
    cy.viewport('iphone-x');
    cy.get('.hamburger-menu').click();
    cy.get('.mobile-menu').should('be.visible');
    cy.get('.mobile-menu a').contains('Home').click();
    cy.get('.mobile-menu').should('not.be.visible');
  });

  it('displays footer', () => {
    cy.get('footer').should('exist');
  });

  it('footer has contact information', () => {
    cy.get('footer').should('contain', 'Contact');
    cy.get('footer').should('contain', '@');
  });

  it('footer has social links', () => {
    cy.get('footer a').should('have.length.greaterThan', 0);
  });
});
