/**
 * Products Page E2E Tests
 */

describe('Products Page', () => {
  beforeEach(() => {
    cy.goToProducts();
  });

  it('displays all products', () => {
    cy.get('.product-grid').should('be.visible');
    cy.get('.product-card').should('have.length.greaterThan', 0);
  });

  it('displays category tabs', () => {
    cy.get('.category-tab').should('have.length.greaterThan', 0);
    cy.get('.category-tab').should('contain', 'All Products');
  });

  it('filters products by category', () => {
    cy.get('.category-tab').contains('Electronics').click();
    cy.get('.product-card').each(($card) => {
      cy.wrap($card).should('contain', 'electronics');
    });
  });

  it('search filters products', () => {
    cy.get('input[placeholder*="Search"]').type('laptop');
    cy.get('button:contains(✕)').should('be.visible');
    
    cy.get('.product-card').each(($card) => {
      cy.wrap($card).should('contain.text', 'laptop');
    });
  });

  it('sorts products by price low to high', () => {
    cy.get('select[id="sort"]').select('price-low-high');
    
    cy.get('.product-card').then(($cards) => {
      const prices = Array.from($cards).map(card => {
        const priceText = Cypress.$(card).find('.product-card-price').text();
        return parseFloat(priceText.replace(/\D/g, ''));
      });
      
      for (let i = 0; i < prices.length - 1; i++) {
        expect(prices[i]).to.be.lessThanOrEqual(prices[i + 1]);
      }
    });
  });

  it('filters by price range', () => {
    cy.get('input[name="price"][value="1"]').click();
    cy.wait(500);
    cy.get('.results-count').should('be.visible');
  });

  it('filters by rating', () => {
    cy.get('input[name="rating"][value="4"]').click();
    cy.wait(500);
    cy.get('.product-card').should('have.length.greaterThan', 0);
  });

  it('displays product count', () => {
    cy.get('.results-count').should('contain', 'products found');
  });

  it('product cards have add to cart button', () => {
    cy.get('.product-card').first().then(($card) => {
      cy.wrap($card).find('button[class*="cart"]').should('exist');
    });
  });

  it('product cards have wishlist button', () => {
    cy.get('.product-card').first().then(($card) => {
      cy.wrap($card).find('button[class*="wishlist"]').should('exist');
    });
  });
});
