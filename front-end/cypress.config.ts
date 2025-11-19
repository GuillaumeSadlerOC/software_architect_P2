const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://oc-p2-frontend:4200',
    supportFile: false,
    setupNodeEvents(on, config) {
    },
  },
});