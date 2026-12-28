import { flatConfigs as importXFlatConfigs } from "eslint-plugin-import-x";
import { createTypeScriptImportResolver } from "eslint-import-resolver-typescript";
import unusedImports from "eslint-plugin-unused-imports";

// Custom Rules
import type { Linter } from "eslint";
import type { TypeScriptResolverOptions } from "eslint-import-resolver-typescript";
import importXRules from "../rules/import";
import { ALL_FILES, TS_FILES } from "../globs";
import type { TypescriptOptions } from "../types";

export default function importConfig(typescript?: TypescriptOptions): Linter.Config[] {
  const resolverOptions: TypeScriptResolverOptions = { alwaysTryTypes: true, bun: true };

  if (typescript !== undefined) {
    resolverOptions.project = typescript.project;
  }

  return [
    importXFlatConfigs.recommended,
    importXFlatConfigs.typescript,

    // ESLint Plugin Import
    {
      files: ALL_FILES,
      plugins: {
        "unused-imports": unusedImports
      },
      settings: {
        "import-x/resolver-next": [createTypeScriptImportResolver(resolverOptions)]
      },
      rules: {
        ...importXRules,

        // unused-imports
        "unused-imports/no-unused-imports": ["error"]
      }
    },

    // TypeScript reports these itself, and @typescript-eslint/no-deprecated covers the last one
    {
      files: TS_FILES,
      rules: {
        "import-x/default": ["off"],
        "import-x/named": ["off"],
        "import-x/namespace": ["off"],
        "import-x/no-unresolved": ["off"],
        "import-x/no-deprecated": ["off"]
      }
    }
  ] as Linter.Config[];
}
