const { defineConfig } = require('cypress')

module.exports = defineConfig({
  reporter: 'mochawesome',
  reporterOptions: {
    reportDir: 'cypress/reports',
    overwrite: false,
    html: true,
    json: true
  },
  
  e2e: {
    baseUrl: 'https://guest:welcome2qauto@qauto2.forstudy.space',
    env: {
      email: 'abbiesun806test+2@gmail.com',
      password: 'Password123!'
    }
  }
})