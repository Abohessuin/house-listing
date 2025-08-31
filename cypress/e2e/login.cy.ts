describe('Login flow', () => {
  const apiBase = Cypress.env('apiBaseUrl') as string;
  const username = Cypress.env('username') as string;
  const password = Cypress.env('password') as string;
  const tokenKey = (Cypress.env('tokenKey') as string) || 'auth_token';

  it('logs in and stores token in localStorage', () => {
    cy.intercept('POST', `${apiBase}/auth`).as('loginApi');

    cy.visit('/login');

    cy.get('input[formcontrolname="username"]').clear().type(username);
    cy.get('input[formcontrolname="password"]').clear().type(password);

    cy.get('[data-cy="login-submit"]')
      .should('be.visible')
      .and('be.enabled')
      .click();

    cy.wait('@loginApi').then(({ response }) => {
      expect(response, 'login response').to.exist;
      expect(response!.statusCode).to.eq(200);
      const token =
        (response!.body?.data?.attributes?.token as string | undefined) ?? '';
      expect(token, 'token in response').to.be.a('string').and.not.be.empty;

      cy.window().then((win) => {
        const raw = win.localStorage.getItem(tokenKey) ?? '';
        expect(raw, `localStorage[${tokenKey}]`).to.not.equal('');
        let contains = raw.includes(token);
        if (!contains) {
          const parsed = JSON.parse(raw);
          const flat = JSON.stringify(parsed);
          contains = flat.includes(token);
        }
        expect(contains, 'localStorage contains token').to.be.true;
      });
    });
  });
});
