// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

/*===============================================================================================================================
-------------------------------------------------Cypress Api Testing Cheat Sheet-------------------------------------------------
=================================================================================================================================

// ==========================================
// CYPRESS API TESTING CHEAT SHEET
// ==========================================

// -------------------------------
// 1. UNIVERSAL API COMMAND
// -------------------------------
// Place this in cypress/support/commands.js
// This makes a reusable 'cy.api()' command
Cypress.Commands.add('api', (method, url, body = {}, headers = {}) => {
  return cy.request({
    method,             // HTTP method: GET, POST, PUT, DELETE, PATCH
    url,                // endpoint URL (can be relative if using baseUrl)
    body,               // request payload (for POST, PUT, PATCH)
    headers,            // headers (auth tokens, content-type, etc.)
    failOnStatusCode: false // do not fail test automatically on non-2xx status
  });
});

// -------------------------------
// 2. BASIC GET REQUEST
// -------------------------------
cy.api('GET', '/users') // Use relative URL if baseUrl is set in cypress.config.js
  .then((res) => {
    // Check HTTP status code
    expect(res.status).to.eq(200);
    // Check response has 'data' property
    expect(res.body).to.have.property('data');
    // Ensure 'data' is an array
    expect(res.body.data).to.be.an('array');
  });

// Shortcut chaining for simple status check
cy.api('GET', '/users')
  .its('status')        // Access the 'status' property
  .should('eq', 200);   // Assert it equals 200

// -------------------------------
// 3. POST REQUEST WITH BODY
// -------------------------------
cy.api('POST', '/users', { 
  name: 'Kanwulf', 
  job: 'QA Engineer' 
}).then((res) => {
  expect(res.status).to.eq(201);        // Created
  expect(res.body.name).to.eq('Kanwulf'); // Response contains correct data
});

// -------------------------------
// 4. PUT / PATCH REQUEST
// -------------------------------
cy.api('PUT', '/users/2', { name: 'Updated User' })
  .then((res) => {
    expect(res.status).to.eq(200); // Updated successfully
  });

// -------------------------------
// 5. DELETE REQUEST
// -------------------------------
cy.api('DELETE', '/users/2')
  .then((res) => {
    expect(res.status).to.eq(204); // No Content
  });

// -------------------------------
// 6. AUTHENTICATION (Bearer Token)
// -------------------------------
const token = 'YOUR_TOKEN_HERE'; // Load token from fixture or env

cy.api('GET', '/profile', {}, {
  Authorization: `Bearer ${token}` // Add headers for auth
}).then((res) => {
  expect(res.status).to.eq(200);
});

// -------------------------------
// 7. REUSING RESPONSE DATA
// -------------------------------
let userId;

// Create user and store ID
cy.api('POST', '/users', { name: 'Kanwulf' })
  .then((res) => {
    userId = res.body.id;
    expect(userId).to.exist;
  });

// Use stored ID for next request
cy.api('GET', `/users/${userId}`)
  .its('status')
  .should('eq', 200);

// -------------------------------
// 8. USING FIXTURES
// -------------------------------
// Load reusable request payloads from cypress/fixtures/user.json
cy.fixture('user.json').then((user) => {
  cy.api('POST', '/users', user)
    .its('status')
    .should('eq', 201);
});

// -------------------------------
// 9. INTERCEPT / MOCK REQUESTS
// -------------------------------
// Simulate a failed GET request
cy.intercept('GET', '/users', { statusCode: 500 }).as('getUsers');
cy.visit('/users-page');    // Page that triggers request
cy.wait('@getUsers');       // Wait for intercepted request

// -------------------------------
// 10. SCHEMA VALIDATION (Optional)
// -------------------------------
import Ajv from 'ajv';
const ajv = new Ajv();

const schema = {
  type: 'object',
  properties: {
    data: { type: 'array' }
  },
  required: ['data']
};

cy.api('GET', '/users')
  .then((res) => {
    const valid = ajv.validate(schema, res.body);
    expect(valid).to.be.true;
  });

// -------------------------------
// 11. LOGGING / DEBUGGING
// -------------------------------
cy.api('GET', '/users').then((res) => {
  cy.log(JSON.stringify(res.body)); // Print response in Cypress log
});

// -------------------------------
// 12. PACKAGE.JSON SCRIPTS
// -------------------------------
/*
{
  "scripts": {
    "open": "cypress open",  // Opens Cypress GUI
    "test": "cypress run"    // Runs all tests headlessly
  }
}
*/

// ==========================================
// This cheat sheet covers almost ALL API testing scenarios:
// GET, POST, PUT, PATCH, DELETE, Auth, Fixtures, Intercept, Schema Validation
// Just modify URLs, method, headers, or body for any endpoint
// ==========================================