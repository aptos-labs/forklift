/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
    preset: "ts-jest",
    testEnvironment: "node",
    testMatch: ["**/src/tests/**/*.test.ts"],
    transform: {
        "^.+\\.[tj]sx?$": ["ts-jest", { tsconfig: { allowJs: true, module: "commonjs", esModuleInterop: true, isolatedModules: true } }],
    },
    transformIgnorePatterns: ["/node_modules/(?!(@aptos-labs|@noble|@scure)/)"],
    testTimeout: 60000,
    verbose: true,
};
