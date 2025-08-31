import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:4200',
    chromeWebSecurity: false,
    video: false,
    setupNodeEvents(on, config) {},
  },
  env: {
    apiBaseUrl: 'https://vn-fe-test-api.iwalabs.info',
    username: 'admin',
    password: 'p@ssw0rd',
    tokenKey: 'oivan.session.token',
  },
});
