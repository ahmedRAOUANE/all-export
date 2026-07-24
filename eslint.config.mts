import obsidianmd from "eslint-plugin-obsidianmd";
import globals from "globals";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig(
	globalIgnores([
		"node_modules",
		"dist",
		"versions.json",
	]),

	// Obsidian plugin (browser)
	{
		files: ["src/**/*.ts"],
		languageOptions: {
			globals: {
				...globals.browser,
				...globals.node,
			},
			parserOptions: {
				projectService: true,
				tsconfigRootDir: import.meta.dirname,
			},
		},
	},

	// Build scripts (Node)
	{
		files: ["scripts/**/*.mjs", "*.mjs"],
		languageOptions: {
			globals: {
				...globals.node,
			},
		},
	},

	{
		rules: {
			"import/no-extraneous-dependencies": ["error", {
				packageDir: "./",
				allowModules: ["electron"],
			}],
		},
	},

	...obsidianmd.configs.recommended,
);