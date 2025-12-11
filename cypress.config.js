const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    // 1️⃣ Setup Mochawesome reporter
    reporter: "cypress-mochawesome-reporter",
    reporterOptions: {
      reportDir: "cypress/reports",       // Where reports will be saved
      charts: true,                        // Show charts in report
      reportPageTitle: "Cypress API Test Report",
      embeddedScreenshots: true,           // Embed screenshots if tests fail
      inlineAssets: true                    // Include assets in report
    },

    setupNodeEvents(on, config) {
      // 2️⃣ Register Mochawesome plugin
      require("cypress-mochawesome-reporter/plugin")(on);

      // 3️⃣ Return the config object
      return config;
    },
  },
});

