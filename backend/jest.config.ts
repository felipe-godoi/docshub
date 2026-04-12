import type { Config } from "jest";

const config: Config = {
  rootDir: ".",
  testRegex: ".*\\.(e2e-spec|integration-spec|spec)\\.ts$",
  transform: {
    "^.+\\.ts$": ["ts-jest", { tsconfig: "tsconfig.json" }]
  },
  testEnvironment: "node"
};

export default config;

