const { defineConfig } = require("cypress");

module.exports = defineConfig({
scrollBehavior:'center',
  // General Cypress settings.
  e2e: {

    // The deployed website that our tests will run against.
    baseUrl: "https://hidayatulislamcollege.vercel.app",

    // Configure how Cypress handles Node.js events.
    setupNodeEvents(on, config) {

      // Load credentials and other environment variables
      // from cypress.env.json.
      return config;
    },

  },

});
