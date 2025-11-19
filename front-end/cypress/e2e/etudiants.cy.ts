describe('Gestion des Étudiants (Mockée)', () => {
  
  beforeEach(() => {

    localStorage.setItem('token', 'FAKE_TOKEN');

    cy.intercept('GET', '/api/etudiants', {
      body: [
        { id: 1, firstName: 'Harry', lastName: 'Potter', email: 'h@p.com' },
        { id: 2, firstName: 'Hermione', lastName: 'Granger', email: 'h@g.com' }
      ]
    }).as('getEtudiants');

    cy.visit('/etudiants');
  });

  it('Doit afficher la liste des étudiants', () => {
    cy.wait('@getEtudiants');
    cy.contains('Harry');
    cy.contains('Hermione');

    cy.get('tr').should('have.length', 3); 
  });

  it('Doit ouvrir le formulaire de création', () => {
    cy.contains('Ajouter un étudiant').click();
    cy.url().should('include', '/etudiants/new');
    cy.contains('Ajouter un étudiant');
  });

  it('Doit créer un étudiant', () => {

    cy.intercept('POST', '/api/etudiants', {
      statusCode: 201,
      body: { id: 3, firstName: 'Ron', lastName: 'Weasley', email: 'r@w.com' }
    }).as('createEtudiant');

    cy.visit('/etudiants/new');

    cy.get('input[formControlName="firstName"]').type('Ron');
    cy.get('input[formControlName="lastName"]').type('Weasley');
    cy.get('input[formControlName="email"]').type('r@w.com');

    cy.get('button[type="submit"]').click();

    cy.wait('@createEtudiant');
    
    cy.url().should('match', /\/etudiants$/);
  });

  it('Doit supprimer un étudiant', () => {

    cy.intercept('DELETE', '/api/etudiants/1', {
      statusCode: 200
    }).as('deleteEtudiant');

    cy.on('window:confirm', () => true);

    cy.get('button[color="warn"]').first().click();

    cy.wait('@deleteEtudiant');
  });
});