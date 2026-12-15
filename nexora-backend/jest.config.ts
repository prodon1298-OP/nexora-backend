
import type { Config } from 'jest';

const config: Config = {
  // ------------------------------------------
  // PROJECT CONFIGURATION
  // ------------------------------------------

  rootDir: '.',

  testEnvironment: 'node',

  // ------------------------------------------
  // TEST DISCOVERY
  // ------------------------------------------

  testMatch: [
    '<rootDir>/**/*.spec.ts',
  ],

  testPathIgnorePatterns: [
    '/node_modules/',
    '/dist/',
    '/coverage/',
  ],

  moduleFileExtensions: [
    'ts',
    'js',
    'json',
  ],

  // ------------------------------------------
  // TYPESCRIPT TRANSFORMATION
  // ------------------------------------------

  transform: {
    '^.+\\.ts$': [
      'ts-jest',
      {
        tsconfig: 'tsconfig.json',
        diagnostics: true,
      },
    ],
  },

  // ------------------------------------------
  // COVERAGE CONFIGURATION
  // ------------------------------------------

  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.spec.ts',
    '!src/main.ts',
  ],

  coverageDirectory: '<rootDir>/coverage',

  coverageReporters: [
    'text',
    'lcov',
    'html',
  ],

  // ------------------------------------------
  // MOCK MANAGEMENT
  // ------------------------------------------

  clearMocks: true,

  restoreMocks: true,

  // ------------------------------------------
  // TEST OUTPUT
  // ------------------------------------------

  verbose: true,
};

export default config;
