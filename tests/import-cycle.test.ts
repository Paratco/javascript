import { expect, test } from "bun:test";
import { ESLint } from "eslint";
import { build } from "./support";

// no-cycle skips node_modules (ignoreExternal); our own files must still be followed.
test("an import cycle between project files is reported", async () => {
  const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: build() });
  const [result] = await eslint.lintFiles(["tests/fixtures/cycle-a.ts"]);

  expect(result.messages.map((message) => message.ruleId)).toContain("import-x/no-cycle");
});
