module.exports = {
  testEnvironment: "jsdom",
  testEnvironmentOptions: {
    url: "http://localhost/index.html",
  },
  testMatch: ["<rootDir>/tests/**/*.test.js"],
  transform: {
    "JS/GF-1\\.js$": "<rootDir>/tests/gf-transform.js",
    "\\.js$": "babel-jest",
  },
  collectCoverageFrom: ["JS/GF-1.js"],
  coverageDirectory: "coverage",
  coverageReporters: ["text", "lcov"],
};
