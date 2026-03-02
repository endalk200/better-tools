import { config as baseConfig } from "./base.js";

/**
 * A shared ESLint configuration for Bun CLI workspaces.
 *
 * @type {import("eslint").Linter.Config[]}
 */
export const cliConfig = [...baseConfig];
