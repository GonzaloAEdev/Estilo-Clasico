module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testMatch: ['**/tests/**/*.test.js'],
  moduleFileExtensions: ['js'],
  collectCoverage: false,
  verbose: true,
  testTimeout: 10000,
  globals: {
    'ts-jest': {
      useESM: true,
    },
  },
}; 