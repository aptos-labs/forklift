module.exports = {
    preset: "ts-jest",
    testEnvironment: "node",
    testMatch: ["**/src/tests/**/*.ts"],
    transform: {
        "^.+\\.[tj]sx?$": ["ts-jest", { tsconfig: { allowJs: true, module: "commonjs", esModuleInterop: true, isolatedModules: true } }],
    },
    transformIgnorePatterns: ["/node_modules/(?!(@aptos-labs|@noble|@scure)/)"],
    testTimeout: 60000,
};

