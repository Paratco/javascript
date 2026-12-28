## [6.0.0](https://github.com/Paratco/javascript/compare/5.0.1...6.0.0) (2026-12-28)

### ⚠ BREAKING CHANGES

* formatting changes. When the first item of a list is on the
  bracket's line, all items must be; otherwise each item gets its own line. New
  rules from typescript-eslint, unicorn and import-x also report code that passed
  before. Run `eslint --fix` first.

### 🐛 Bug Fixes

* allow Bun 1.5 ([0a35c92](https://github.com/Paratco/javascript/commit/0a35c9245b57faf6f45ffecb095fa0df676f1dbd))

### ⚡ Performance

* skip node_modules in no-cycle and drop import rules TypeScript covers ([5cdb635](https://github.com/Paratco/javascript/commit/5cdb6354caa258593003467876ee369cf37ab4f9))

### ⬆️ Dependency Updates

* bump all lint plugins and move to [@stylistic](https://github.com/stylistic) 6 ([8a7cef2](https://github.com/Paratco/javascript/commit/8a7cef229c939885277f11645ee2b044b66f94df))

## [5.0.1](https://github.com/Paratco/javascript/compare/5.0.0...5.0.1) (2026-09-26)

### 🐛 Bug Fixes

* **release:** also publish to GitHub Packages ([#708](https://github.com/Paratco/javascript/issues/708)) ([c5ce6ff](https://github.com/Paratco/javascript/commit/c5ce6ffb7955407b4de010fe6b28df32e01b8022))

## [5.0.0](https://github.com/Paratco/javascript/compare/4.0.0...5.0.0) (2026-08-22)

### ⚠ BREAKING CHANGES

* 25 new error-level unicorn rules are now enforced.
Consumers may see new errors on existing code. Several of the kept rules
prefer recent JS APIs (Object.groupBy, Set methods, iterator helpers,
Uint8Array base64) — projects targeting older runtimes need a polyfill.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>

### 🚀 Features

* bump eslint-plugin-unicorn from 68.0.0 to 73.0.0 ([1a9bd2d](https://github.com/Paratco/javascript/commit/1a9bd2d2af987da74a4dbe6abc005f306d730800))

### 🐛 Bug Fixes

* apply parserOptions to every supported file extension ([6769c57](https://github.com/Paratco/javascript/commit/6769c5766188ff530bd6738ebaac3b7689f46a09))
* **stylistic:** drop conflicting field-to-field rule in lines-between-class-members ([32b69b5](https://github.com/Paratco/javascript/commit/32b69b59c932b00b6fcc11f164651250c748595b))

### ⬆️ Dependency Updates

* **deps:** bump @eslint-react/eslint-plugin from ^5.9.1 to ^5.18.6 ([1f61cdb](https://github.com/Paratco/javascript/commit/1f61cdb3cb94ac8c2277c920cac9009b5a2662ee))
* **deps:** bump @eslint-react/kit and @typescript-eslint/types ([d6ec4e0](https://github.com/Paratco/javascript/commit/d6ec4e0b9f6f68c2fd10ec6d2cf8909d2f416768))
* **deps:** bump eslint from 10.5.0 to 10.9.0 ([6e63d7a](https://github.com/Paratco/javascript/commit/6e63d7a54b96c5cb4224d33e0fb26e864140e313))
* **deps:** bump eslint-plugin-import-x from 4.16.2 to 4.17.1 ([8d2cb71](https://github.com/Paratco/javascript/commit/8d2cb711f1be9612a052e37d64a17c240d300ea6))
* **deps:** bump eslint-plugin-react-refresh from 0.5.3 to 0.5.4 ([92ce082](https://github.com/Paratco/javascript/commit/92ce0826447b0e249aad1fa269e65fbf63176554))
* **deps:** bump globals from 17.6.0 to 17.11.0 ([b356d1e](https://github.com/Paratco/javascript/commit/b356d1e489432972ab78398f9868cf019ba164f8))
* **deps:** bump typescript-eslint from 8.61.1 to 8.67.0 ([68b7978](https://github.com/Paratco/javascript/commit/68b797855f16123b666a3572741f5ecab8fe34d6))

## [4.0.0](https://github.com/Paratco/javascript/compare/3.4.0...4.0.0) (2026-06-20)

### ⚠ BREAKING CHANGES

* requires ESLint 10. The enabled rule set changes with the
new major versions of ESLint, typescript-eslint, and eslint-plugin-unicorn,
which can surface new lint errors in consuming projects.

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>
* the React rule set is now provided by @eslint-react. Rule
IDs change from `react/*` to `@eslint-react/*` (and `@eslint-react/kit/*`),
so any consumer overrides targeting `react/*` rule names must be updated.

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>
* the CommonJS entry is removed. `exports` no longer has a
`require` condition and only ships `./dist/index.js` (ESM) + types, so
`require("@paratco/eslint-config")` no longer works — consumers must use
ESM `import`. (The CJS build was already non-functional since @eslint-react
is ESM-only.)

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>
* oxlint is no longer wired up or supported by this config.
Projects relying on the bundled oxlint integration must configure oxlint
independently.

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>
* development now requires Bun. yarn.lock and .yarnrc.yml
are removed in favor of bun.lock; CI installs and runs scripts via Bun,
and lint runs through `bunx --bun eslint`.

Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>

### 🚀 Features

* migrate package manager from yarn to bun ([2520827](https://github.com/Paratco/javascript/commit/252082780f13eca7ce5c12f772bb2cf279f10062))
* remove oxlint/oxc integration ([0d6e92b](https://github.com/Paratco/javascript/commit/0d6e92b3e659088e79d0ac5d5786cefa48f9a37e))
* replace eslint-plugin-react with [@eslint-react](https://github.com/eslint-react) ([8a29249](https://github.com/Paratco/javascript/commit/8a29249ce65f29f1b109ec0bf14bfb4b7cec2d73))
* upgrade to eslint 10 toolchain and curate new unicorn rules ([38b5dad](https://github.com/Paratco/javascript/commit/38b5dadc2ca78f3750242099b53c722ea363535a))

### 📦 Build System

* replace tsdown with bun build and publish ESM-only ([491fba9](https://github.com/Paratco/javascript/commit/491fba9b0f93ebd0ab7b8a97b790d4ca2ba68b6e))

## [3.4.0](https://github.com/Paratco/javascript/compare/3.3.2...3.4.0) (2026-05-17)

### 🚀 Features

* Add 'files' option to scope configs ([a3daef1](https://github.com/Paratco/javascript/commit/a3daef19428013b480b773d27e25c7757fd523b2))

## [3.3.2](https://github.com/Paratco/javascript/compare/3.3.1...3.3.2) (2026-05-17)

### 🐛 Bug Fixes

* turn off no-unnecessary-type-assertion ([c597ff0](https://github.com/Paratco/javascript/commit/c597ff0b32944eddafd6a030c0189e3e84672b23))

## [3.3.1](https://github.com/Paratco/javascript/compare/3.3.0...3.3.1) (2026-05-16)

### ⬆️ Dependency Updates

* **deps:** bump deps to eslint < 10 ([d7d3bcc](https://github.com/Paratco/javascript/commit/d7d3bcc52bb6d3ddc2d019b2ffe124ad9e246b68))

## [3.3.0](https://github.com/Paratco/javascript/compare/3.2.2...3.3.0) (2025-12-06)

### 🚀 Features

* added commonjs exports ([1885e8a](https://github.com/Paratco/javascript/commit/1885e8a74df7e60deb01416c6ede50f818fadbb7))

### ⬆️ Dependency Updates

* **deps:** bump @eslint/js from 9.38.0 to 9.39.1 ([23df2fa](https://github.com/Paratco/javascript/commit/23df2fa4eb234185f019eed2cdaafb5350fa535d))
* **deps:** bump @stylistic/eslint-plugin from 5.5.0 to 5.6.1 ([56479df](https://github.com/Paratco/javascript/commit/56479dfdfaaf18d2b9d28ca2a2822913adcfd4b8))
* **deps:** bump eslint from 9.38.0 to 9.39.1 ([ae6fba4](https://github.com/Paratco/javascript/commit/ae6fba41f3e53331d3a1e9e9bae76b94bc33daa1))
* **deps:** bump globals from 16.4.0 to 16.5.0 ([8312b03](https://github.com/Paratco/javascript/commit/8312b03445ab0e5cf08e2b5a2435e9fe83041eab))
* **deps:** bump typescript-eslint from 8.46.2 to 8.48.1 ([da52623](https://github.com/Paratco/javascript/commit/da5262345483d888b7632e8b2a3f29e13a7f57eb))

## [3.2.2](https://github.com/Paratco/javascript/compare/3.2.1...3.2.2) (2025-10-29)

### 🐛 Bug Fixes

* react-hook config ([86cd1cf](https://github.com/Paratco/javascript/commit/86cd1cf44dd192128f6a995238806fffcb144775))

## [3.2.1](https://github.com/Paratco/javascript/compare/3.2.0...3.2.1) (2025-10-27)

### ⬆️ Dependency Updates

* **deps:** bump @eslint/js from 9.34.0 to 9.38.0 ([f95ebc9](https://github.com/Paratco/javascript/commit/f95ebc995b40029e04e49ffaf8bc427fe1acf07d))
* **deps:** bump @stylistic/eslint-plugin from 5.2.3 to 5.5.0 ([bac59a6](https://github.com/Paratco/javascript/commit/bac59a6c446d73c465b216fac52161ca826b54d5))
* **deps:** bump eslint from 9.34.0 to 9.38.0 ([0abe8d8](https://github.com/Paratco/javascript/commit/0abe8d8b633bb824304a43450ea42d1678057187))
* **deps:** bump eslint-plugin-react-hooks from 5.2.0 to 7.0.1 ([589c18b](https://github.com/Paratco/javascript/commit/589c18b20905ac1f457cf914dfe69a1a35167214))
* **deps:** bump eslint-plugin-react-refresh from 0.4.20 to 0.4.24 ([4f998d2](https://github.com/Paratco/javascript/commit/4f998d26ce714d3c77f83e08d70d463100590ba3))
* **deps:** bump eslint-plugin-unicorn from 60.0.0 to 62.0.0 ([7d4dea5](https://github.com/Paratco/javascript/commit/7d4dea5924636a3d35b36e844879a0ce05f019a4))
* **deps:** bump eslint-plugin-unused-imports from 4.2.0 to 4.3.0 ([55ef970](https://github.com/Paratco/javascript/commit/55ef9705286a873c70c9dfa11a41d1d3db2690d5))
* **deps:** bump typescript-eslint from 8.41.0 to 8.46.2 ([00ed67e](https://github.com/Paratco/javascript/commit/00ed67e23db65020e41c5f2fe38907a40fc9bf76))

## [3.2.0](https://github.com/Paratco/javascript/compare/3.1.4...3.2.0) (2025-08-31)

### 🚀 Features

* added bun to typescript resolver ([5e01944](https://github.com/Paratco/javascript/commit/5e019448b8bc4a0c8d1c8a67e5c9510e5f8a4258))

### 🐛 Bug Fixes

* removed unused-imports/no-unused-vars ([98bbafa](https://github.com/Paratco/javascript/commit/98bbafaa315f89dfc72a6dffee495250917f9cf2))

### ⬆️ Dependency Updates

* **deps:** bump @eslint/js from 9.33.0 to 9.34.0 ([c795ece](https://github.com/Paratco/javascript/commit/c795ece6a5d6dd764018a1d867cbe416e9a2d020))
* **deps:** bump eslint from 9.33.0 to 9.34.0 ([2b42bc0](https://github.com/Paratco/javascript/commit/2b42bc0fd7caf6b687ae9d8fd4ff1c8526aa3571))
* **deps:** bump eslint-plugin-unused-imports from 4.1.4 to 4.2.0 ([f722d73](https://github.com/Paratco/javascript/commit/f722d734fd789d9f1be28c2dbefcc253528a7e39))
* **deps:** bump typescript-eslint from 8.39.1 to 8.41.0 ([f58db24](https://github.com/Paratco/javascript/commit/f58db24ad44654af7c1de3b4f0be5f7b14e9aa6a))

## [3.1.4](https://github.com/Paratco/javascript/compare/3.1.3...3.1.4) (2025-08-12)

### 🐛 Bug Fixes

* change react fragment style ([4b86674](https://github.com/Paratco/javascript/commit/4b86674d0ab74fcdc1887c357e70a5a8c36cdda7))

### ⬆️ Dependency Updates

* **deps:** bump @eslint/js from 9.32.0 to 9.33.0 ([f2e5822](https://github.com/Paratco/javascript/commit/f2e5822465ec05f2503f2eb8263151aef201b294))
* **deps:** bump @stylistic/eslint-plugin from 5.2.2 to 5.2.3 ([5b38086](https://github.com/Paratco/javascript/commit/5b38086137b99c47bd6402743151fce77fa877c1))
* **deps:** bump eslint from 9.32.0 to 9.33.0 ([55e38b7](https://github.com/Paratco/javascript/commit/55e38b74db5cc9f5d74a7521cb6a512c6f76689f))
* **deps:** bump typescript-eslint from 8.39.0 to 8.39.1 ([0571710](https://github.com/Paratco/javascript/commit/05717109a68a9e679f56e3534d1f18cd385462ee))

## [3.1.3](https://github.com/Paratco/javascript/compare/3.1.2...3.1.3) (2025-08-07)

### ⬆️ Dependency Updates

* **deps:** bump typescript-eslint from 8.38.0 to 8.39.0 ([0decf4d](https://github.com/Paratco/javascript/commit/0decf4d5ff75653cf7a4dac7ba30d8e5bf131629))

## [3.1.2](https://github.com/Paratco/javascript/compare/3.1.1...3.1.2) (2025-07-25)

### 🐛 Bug Fixes

* fixed semantic release ([14a18df](https://github.com/Paratco/javascript/commit/14a18dff1f22c9bdca4f1ce52992354194c98e7b))

### ⬆️ Dependency Updates

* **deps:** bump @eslint/js from 9.31.0 to 9.32.0 ([34b3bd6](https://github.com/Paratco/javascript/commit/34b3bd695e1714a2f9dffb243bc7afb5753ef26d))
* **deps:** bump eslint from 9.31.0 to 9.32.0 ([9f41b28](https://github.com/Paratco/javascript/commit/9f41b28b25b9d8cf0bfd361b1c58378f2c9f0b40))

## [3.1.1](https://github.com/Paratco/javascript/compare/3.1.0...3.1.1) (2025-07-23)


### Bug Fixes

* update unicorn/catch-error-name default ignores ([b60fc67](https://github.com/Paratco/javascript/commit/b60fc6747f0071f9f00451f341a12cb1c24f965f))

# [3.1.0](https://github.com/Paratco/javascript/compare/3.0.0...3.1.0) (2025-07-21)


### Features

* add react version detection ([9f5f792](https://github.com/Paratco/javascript/commit/9f5f792bab0fab13d6b2a17b153b51b040cff346))

# [3.0.0](https://github.com/Paratco/javascript/compare/2.3.1...3.0.0) (2025-07-20)


* docs!: new api documented ([e4d313b](https://github.com/Paratco/javascript/commit/e4d313b17e3648c1096086bbb8cd4bdc9a3be5fe))


### Bug Fixes

* fixed problem in import config with typescript ([05e1f71](https://github.com/Paratco/javascript/commit/05e1f7121f082b606ec4c2121119c3406b1e665b))
* removed oxc flag ([f75714f](https://github.com/Paratco/javascript/commit/f75714f2cb1a7350ba5f5b1f7128d64f3735786a))


### BREAKING CHANGES

* new api documented

# [3.0.0](https://github.com/Paratco/javascript/compare/2.3.1...3.0.0) (2025-07-20)


* docs!: new api documented ([e4d313b](https://github.com/Paratco/javascript/commit/e4d313b17e3648c1096086bbb8cd4bdc9a3be5fe))


### Bug Fixes

* fixed problem in import config with typescript ([05e1f71](https://github.com/Paratco/javascript/commit/05e1f7121f082b606ec4c2121119c3406b1e665b))
* removed oxc flag ([f75714f](https://github.com/Paratco/javascript/commit/f75714f2cb1a7350ba5f5b1f7128d64f3735786a))


### BREAKING CHANGES

* new api documented
