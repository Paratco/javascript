import type { Linter } from "eslint";

export default {
  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/catch-error-name.md
  // Enforce a specific parameter name in catch clauses.
  "unicorn/catch-error-name": [
    "error",
    {
      ignore: [String.raw`^error[\da-zA-Z_]*$`]
    }
  ],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/filename-case.md
  // Enforce a case style for filenames.
  "unicorn/filename-case": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/prevent-abbreviations.md
  // Prevent abbreviations.
  "unicorn/prevent-abbreviations": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/no-null.md
  // Disallow the use of the null literal.
  "unicorn/no-null": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/no-negated-condition.md
  // Disallow negated conditions.
  "unicorn/no-negated-condition": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/switch-case-braces.md
  // Enforce consistent brace style for case clauses.
  "unicorn/switch-case-braces": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/prefer-spread.md
  // Prefer the spread operator over Array.from(…), Array#concat(…), Array#{slice,toSpliced}() and String#split('').
  "unicorn/prefer-spread": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/prefer-at.md
  // Prefer .at() method for index access and String#charAt().
  "unicorn/prefer-at": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/no-typeof-undefined.md
  // Disallow comparing undefined using typeof.
  "unicorn/no-typeof-undefined": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/no-static-only-class.md
  // Disallow classes that only have static members.
  "unicorn/no-static-only-class": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/no-top-level-side-effects.md
  // Disallow top-level side effects in exported modules.
  "unicorn/no-top-level-side-effects": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/no-break-in-nested-loop.md
  // Disallow `break` and `continue` in nested loops and switches inside loops.
  "unicorn/no-break-in-nested-loop": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/prefer-short-arrow-method.md
  // Prefer arrow function properties over methods with a single return.
  "unicorn/prefer-short-arrow-method": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/max-nested-calls.md
  // Limit the depth of nested calls.
  "unicorn/max-nested-calls": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/consistent-boolean-name.md
  // Enforce consistent naming for boolean names.
  "unicorn/consistent-boolean-name": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/consistent-class-member-order.md
  // Enforce consistent class member order.
  "unicorn/consistent-class-member-order": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/prefer-uint8array-base64.md
  // Prefer `Uint8Array#toBase64()` and `Uint8Array.fromBase64()` over `atob()`, `btoa()`, and `Buffer` base64 conversions.
  // Kept on deliberately: upstream demoted this to off in v73, but the native path is faster and the
  // gap is polyfillable.
  "unicorn/prefer-uint8array-base64": ["error"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/prefer-iterator-to-array.md
  // Prefer `Iterator#toArray()` over temporary arrays from iterator spreads.
  "unicorn/prefer-iterator-to-array": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/prefer-split-limit.md
  // Prefer `String#split()` with a limit.
  "unicorn/prefer-split-limit": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/prefer-minimal-ternary.md
  // Prefer moving ternaries into the minimal varying part of an expression.
  "unicorn/prefer-minimal-ternary": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/no-non-function-verb-prefix.md
  // Disallow non-function values with function-style verb prefixes.
  "unicorn/no-non-function-verb-prefix": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/prefer-https.md
  // Prefer HTTPS over HTTP.
  "unicorn/prefer-https": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/class-reference-in-static-methods.md
  // Enforce consistent class references in static methods.
  "unicorn/class-reference-in-static-methods": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/prefer-await.md
  // Prefer await over promise chaining.
  "unicorn/prefer-await": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/no-top-level-assignment-in-function.md
  // Disallow assigning to top-level variables from inside functions.
  "unicorn/no-top-level-assignment-in-function": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/no-unsafe-string-replacement.md
  // Disallow non-literal replacement values in String#replace() and String#replaceAll().
  "unicorn/no-unsafe-string-replacement": ["warn"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/name-replacements.md
  // Enforce replacements for variable, property, and filenames.
  "unicorn/name-replacements": "off",

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/no-nonstandard-builtin-properties.md
  // Disallow non-standard properties on built-in objects.
  "unicorn/no-nonstandard-builtin-properties": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/single-line-block-comment-style.md
  // Enforce a consistent style for single-line block comments.
  // Off: the default `multiline` style rewrites `/* x */` and one-line `/** x */` JSDoc into
  // multi-line comments. We take no stance on comment shape (see @stylistic/multiline-comment-style).
  "unicorn/single-line-block-comment-style": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/prefer-promise-try.md
  // Prefer `Promise.try()` over promise-wrapping boilerplate.
  // Off: flags everyday `Promise.resolve().then(() => f())` and `Promise.try()` is too new to require.
  "unicorn/prefer-promise-try": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/prefer-then-catch.md
  // Prefer `.then().catch()` over `.then(…, …)` for error handling.
  // Off: not equivalent. `.then(a, b)` does not catch errors thrown by `a`, `.then(a).catch(b)` does.
  "unicorn/prefer-then-catch": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/prefer-dom-node-html-methods.md
  // Prefer `.getHTML()` and `.setHTML()` over `.innerHTML`.
  // Off: fires on plain `.innerHTML` reads, and `.setHTML()` (Sanitizer API) is not polyfillable.
  "unicorn/prefer-dom-node-html-methods": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/prefer-ternary.md
  // Prefer ternary expressions over simple `if` statements.
  // Off: also rewrites guard clauses (`if (x) return a; return b;`), the shape `prefer-early-return` asks for.
  "unicorn/prefer-ternary": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/prefer-early-return.md
  // Prefer early returns over wrapping the rest of a function in an `if`.
  // A short `if` at the end of a function reads better than an inverted guard, so only longer ones count.
  "unicorn/prefer-early-return": ["error", { maximumStatements: 3 }],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/prefer-continue.md
  // Prefer early `continue` over wrapping the rest of a loop body in an `if`.
  // Same limit as `prefer-early-return`.
  "unicorn/prefer-continue": ["error", { maximumStatements: 3 }],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/prefer-smaller-scope.md
  // Move declarations to the smallest scope that uses them.
  // Types stay at the top of the module, next to the schema they are inferred from.
  "unicorn/prefer-smaller-scope": ["error", { checkTypeAliases: false }],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/no-asterisk-prefix-in-documentation-comments.md
  // Disallow the leading `*` on JSDoc lines.
  // Off: every editor and formatter writes JSDoc with it.
  "unicorn/no-asterisk-prefix-in-documentation-comments": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/require-spread-parentheses.md
  // Require parentheses around a spread expression such as `...(a && b)`.
  // Off: taste only, precedence is never ambiguous after `...`.
  "unicorn/require-spread-parentheses": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/prefer-string-coercion.md
  // Prefer `String(x)` over `x.toString()`.
  // Off: on a typed value both are the same, and `String()` hides a null that `.toString()` would throw on.
  "unicorn/prefer-string-coercion": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/no-unnecessary-parameters.md
  // Disallow parameters that get the same value at every call.
  // Off: only sees calls in the same file, and a named parameter often documents the value.
  "unicorn/no-unnecessary-parameters": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/prefer-options-parameter.md
  // Prefer an options object over several optional parameters.
  // Off: an API design choice, not a mistake.
  "unicorn/prefer-options-parameter": ["off"],

  // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/no-magic-escape-sequences.md
  // Require a named constant for escape sequences.
  // Off: a comment next to a single use does the same.
  "unicorn/no-magic-escape-sequences": ["off"]
} as const satisfies Linter.RulesRecord;
