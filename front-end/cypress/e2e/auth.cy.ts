describe('Authentification (Mockée)', () => {
  
  it('Doit afficher la page de login par défaut', () => {
    cy.visit('/');
    cy.contains('Connexion');
    cy.url().should('include', '/login');
  });

  it('Doit rediriger vers /etudiants après un login succès', () => {

    cy.intercept('POST', '/api/login', {
      statusCode: 200,
      body: "FAKE_JWT_TOKEN_POUR_TEST_E2E"
    }).as('loginRequest');

    cy.visit('/login');

    cy.get('input[formControlName="login"]').type('testuser');
    cy.get('input[formControlName="password"]').type('password');
    
    cy.get('button[type="submit"]').click();

    cy.wait('@loginRequest');

    cy.url().should('include', '/etudiants');
  });

  it('Doit permettre la navigation vers Inscription', () => {
    cy.visit('/login');
    cy.contains('Inscription').click();
    cy.url().should('include', '/register');
    cy.contains('Inscription');
  });
});