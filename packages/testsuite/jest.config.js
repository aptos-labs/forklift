module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  verbose: true,
  reporters: ['default'],
  roots: ['<rootDir>/src'],
  testMatch: ['**/tests/**/*.ts', '**/?(*.)+(spec|test).ts'],
  transform: {
    '^.+\\.[tj]sx?$': ['ts-jest', {
      tsconfig: {
        types: ['jest', 'node'],
        allowJs: true,
        module: 'commonjs',
        esModuleInterop: true,
        isolatedModules: true,
      },
    }],
  },
  transformIgnorePatterns: [],
  testTimeout: 120000 // 120 seconds for integration tests
};
