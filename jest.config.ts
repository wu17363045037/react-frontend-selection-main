import type { Config } from 'jest';

const config: Config = {
    testEnvironment: 'jsdom',

    testMatch: [
        '**/__tests__/**/*.test.[jt]s?(x)',
        '**/?(*.)+(spec|test).[jt]s?(x)'
    ],

    transform: {
        "^.+\\.(js|jsx|ts|tsx)$": "babel-jest"
    },

    collectCoverage: true,
    coverageDirectory: 'coverage',
    coverageReporters: ['html', 'text-summary'],

    testPathIgnorePatterns: ['/node_modules/', '/dist/'],
};

export default config;