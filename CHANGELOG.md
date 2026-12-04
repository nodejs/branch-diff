## [4.2.1](https://github.com/nodejs/branch-diff/compare/v4.2.0...v4.2.1) (2026-12-04)

### Trivial Changes

* **deps-dev:** bump semantic-release from 25.0.9 to 26.0.1 ([#105](https://github.com/nodejs/branch-diff/issues/105)) ([54de605](https://github.com/nodejs/branch-diff/commit/54de605c6deaba0bb987a3a547576d657466782d))

## [4.2.0](https://github.com/nodejs/branch-diff/compare/v4.1.2...v4.2.0) (2026-11-28)

### Features

* add --help ([#104](https://github.com/nodejs/branch-diff/issues/104)) ([823741a](https://github.com/nodejs/branch-diff/commit/823741a57d37fc6a76cb26750a1a16c014b98f01)), closes [#20](https://github.com/nodejs/branch-diff/issues/20)

## [4.1.2](https://github.com/nodejs/branch-diff/compare/v4.1.1...v4.1.2) (2026-11-28)

### Tests

* add CLI tests, trim CI matrix, bump deps ([#103](https://github.com/nodejs/branch-diff/issues/103)) ([b1ffcae](https://github.com/nodejs/branch-diff/commit/b1ffcaee14a265cb456bec7126b2f47b44493671))

## [4.1.1](https://github.com/nodejs/branch-diff/compare/v4.1.0...v4.1.1) (2026-11-28)

### Trivial Changes

* remove `gitexec` in favor of built-in `spawn` ([#100](https://github.com/nodejs/branch-diff/issues/100)) ([b044bf1](https://github.com/nodejs/branch-diff/commit/b044bf1fac0b98cf4a62187c43c9f953997443d1))

## [4.1.0](https://github.com/nodejs/branch-diff/compare/v4.0.2...v4.1.0) (2026-11-28)

### Features

* add `sequence-drop` passthru CLI flag ([#99](https://github.com/nodejs/branch-diff/issues/99)) ([0b92a4e](https://github.com/nodejs/branch-diff/commit/0b92a4e4e8682d13e4a4039cac02658fb446d2b8))

## [4.0.2](https://github.com/nodejs/branch-diff/compare/v4.0.1...v4.0.2) (2026-11-20)

### Trivial Changes

* do not run CI more than once ([#101](https://github.com/nodejs/branch-diff/issues/101)) ([91581e3](https://github.com/nodejs/branch-diff/commit/91581e32e40822aa65f8377b1992e1f2efd32b22))

## [4.0.1](https://github.com/nodejs/branch-diff/compare/v4.0.0...v4.0.1) (2026-11-02)

### Trivial Changes

* **deps:** bump actions/setup-node ([#97](https://github.com/nodejs/branch-diff/issues/97)) ([cd8508f](https://github.com/nodejs/branch-diff/commit/cd8508ff4582339a83133b19019d8768470975d6))

## [4.0.0](https://github.com/nodejs/branch-diff/compare/v3.1.8...v4.0.0) (2026-10-05)

### ⚠ BREAKING CHANGES

* --sha, --plaintext, --markdown and --simple are
removed; use --format=<sha|plaintext|markdown|simple|messageonly>.

### Bug Fixes

* strict CLI parsing, drop legacy format shorthands ([9980df7](https://github.com/nodejs/branch-diff/commit/9980df735f27cd0e1316716e92e8bca26c8ad875))

### Trivial Changes

* **deps:** bump changelog-maker from 4.4.52 to 5.0.5 ([a0aad9e](https://github.com/nodejs/branch-diff/commit/a0aad9ef5f990e5f795c8a5c02c2f69840fe7067))

## [3.1.8](https://github.com/nodejs/branch-diff/compare/v3.1.7...v3.1.8) (2026-07-30)

### Trivial Changes

* downgrade broken changelog maker, backfill, rework GHA ([#91](https://github.com/nodejs/branch-diff/issues/91)) ([3c50d17](https://github.com/nodejs/branch-diff/commit/3c50d1791091a70dea10228c533e74cfb9036a7a))

## [3.1.7](https://github.com/nodejs/branch-diff/compare/v3.1.6...v3.1.7) (2026-07-29)

### Trivial Changes

* **ci:** slow down dependabot, group, pin actions by hash ([#90](https://github.com/nodejs/branch-diff/issues/90)) ([a31e2ff](https://github.com/nodejs/branch-diff/commit/a31e2ffef6d61d18ce45bffec9cbabe710566d48))

## [3.1.6](https://github.com/nodejs/branch-diff/compare/v3.1.5...v3.1.6) (2026-07-16)

### Trivial Changes

* **deps:** bump actions/setup-node from 6.4.0 to 7.0.0 ([#89](https://github.com/nodejs/branch-diff/issues/89)) ([53e39b5](https://github.com/nodejs/branch-diff/commit/53e39b50af203c68c004e36654a2e7d546b9b118))

## [3.1.5](https://github.com/nodejs/branch-diff/compare/v3.1.4...v3.1.5) (2026-06-22)

### Trivial Changes

* **deps:** bump actions/checkout from 6 to 7 ([#88](https://github.com/nodejs/branch-diff/issues/88)) ([c7a04e0](https://github.com/nodejs/branch-diff/commit/c7a04e0b42791a0721b9e7b43f6dd2e39b45f473))

## [3.1.4](https://github.com/nodejs/branch-diff/compare/v3.1.3...v3.1.4) (2026-04-28)

### Trivial Changes

* **deps:** bump actions/setup-node from 6.3.0 to 6.4.0 ([#87](https://github.com/nodejs/branch-diff/issues/87)) ([d2dd5fe](https://github.com/nodejs/branch-diff/commit/d2dd5fe43c5c76cd3107b990b0dc347dbdcb5ced))

## [3.1.3](https://github.com/nodejs/branch-diff/compare/v3.1.2...v3.1.3) (2026-03-06)

### Trivial Changes

* **deps:** bump actions/setup-node from 6.2.0 to 6.3.0 ([#86](https://github.com/nodejs/branch-diff/issues/86)) ([c08a6a5](https://github.com/nodejs/branch-diff/commit/c08a6a5bbb4f5834b726c26384810bae43a80b83))

## [3.1.2](https://github.com/nodejs/branch-diff/compare/v3.1.1...v3.1.2) (2026-01-21)

### Trivial Changes

* **deps:** bump actions/checkout from 4 to 5 ([#79](https://github.com/nodejs/branch-diff/issues/79)) ([81f19bf](https://github.com/nodejs/branch-diff/commit/81f19bfe35969943a1c4cd99b75eac5a2062f9f7))
* **deps:** bump actions/checkout from 5 to 6 ([#82](https://github.com/nodejs/branch-diff/issues/82)) ([ea30da6](https://github.com/nodejs/branch-diff/commit/ea30da61fc544d78db326cbc5bbba29832ef368b))
* **deps:** bump actions/setup-node from 4.0.3 to 4.0.4 ([f140348](https://github.com/nodejs/branch-diff/commit/f140348426dd36fddd3e14a6e32e1e9db3b81a22))
* **deps:** bump actions/setup-node from 4.0.4 to 4.1.0 ([878b0c2](https://github.com/nodejs/branch-diff/commit/878b0c2f838ef86104838f054daa05f92304e7d0))
* **deps:** bump actions/setup-node from 4.1.0 to 4.2.0 ([#76](https://github.com/nodejs/branch-diff/issues/76)) ([3070612](https://github.com/nodejs/branch-diff/commit/3070612e8604d5fa1b71b53d36b2531253c3cae1))
* **deps:** bump actions/setup-node from 4.2.0 to 4.3.0 ([f10143b](https://github.com/nodejs/branch-diff/commit/f10143b2a99505d093e29f06ae9e35d08f2ee2fd))
* **deps:** bump actions/setup-node from 4.3.0 to 4.4.0 ([5060bdd](https://github.com/nodejs/branch-diff/commit/5060bdd921bca5554b6a51c9aecae1bf26ccc5bb))
* **deps:** bump actions/setup-node from 4.4.0 to 5.0.0 ([65a0e19](https://github.com/nodejs/branch-diff/commit/65a0e19594a3a8a035483e4feec14243dd753388))
* **deps:** bump actions/setup-node from 5.0.0 to 6.0.0 ([b276ba3](https://github.com/nodejs/branch-diff/commit/b276ba311ea14bdce8b26a6259c294ca25aaf828))
* **deps:** bump actions/setup-node from 6.0.0 to 6.1.0 ([#83](https://github.com/nodejs/branch-diff/issues/83)) ([abe1cea](https://github.com/nodejs/branch-diff/commit/abe1cead7bddb49c07062f8fe22c1ee616d7c16f))
* **deps:** bump actions/setup-node from 6.1.0 to 6.2.0 ([#84](https://github.com/nodejs/branch-diff/issues/84)) ([4d0f2ca](https://github.com/nodejs/branch-diff/commit/4d0f2ca9163b553e729be05764318eed861e7473))
* switch to npm OIDC publishing ([#85](https://github.com/nodejs/branch-diff/issues/85)) ([961182f](https://github.com/nodejs/branch-diff/commit/961182fcf5930eca95eeac09344c9d2eba2fe59e))

## [3.1.1](https://github.com/nodejs/branch-diff/compare/v3.1.0...v3.1.1) (2024-07-19)

### Bug Fixes

* add commit.prurl check ([#72](https://github.com/nodejs/branch-diff/issues/72)) ([1ceae1a](https://github.com/nodejs/branch-diff/commit/1ceae1abbf038a25de4609d15460fc413c627809))

## [3.1.0](https://github.com/nodejs/branch-diff/compare/v3.0.5...v3.1.0) (2024-07-16)

### Features

* support PR-URL with trailing slash ([#70](https://github.com/nodejs/branch-diff/issues/70)) ([a0d1846](https://github.com/nodejs/branch-diff/commit/a0d18469ed69fe0d55a0742901e697faf430e353))

## [3.0.5](https://github.com/nodejs/branch-diff/compare/v3.0.4...v3.0.5) (2024-07-10)

### Trivial Changes

* **deps:** bump actions/setup-node from 4.0.2 to 4.0.3 ([adc2e60](https://github.com/nodejs/branch-diff/commit/adc2e600e2acaa95f1950079e86798c20bde08cf))
* use `pipeline` from `node:stream/promises` ([70062d4](https://github.com/nodejs/branch-diff/commit/70062d421f14f30c1fc0829e1aa4c6cdb3aac838))

## [3.0.4](https://github.com/nodejs/branch-diff/compare/v3.0.3...v3.0.4) (2024-02-07)


### Trivial Changes

* update repository URL ([#65](https://github.com/nodejs/branch-diff/issues/65)) ([0a3d35d](https://github.com/nodejs/branch-diff/commit/0a3d35d8ae68f57a0d466f212aa23d20a77f8e8d))

## [3.0.3](https://github.com/rvagg/branch-diff/compare/v3.0.2...v3.0.3) (2024-02-07)


### Trivial Changes

* **deps:** bump actions/setup-node from 4.0.1 to 4.0.2 ([#64](https://github.com/rvagg/branch-diff/issues/64)) ([0a8c56c](https://github.com/rvagg/branch-diff/commit/0a8c56ccd7adfd6774cff2b77309de9447fe4e7c))

## [3.0.2](https://github.com/rvagg/branch-diff/compare/v3.0.1...v3.0.2) (2024-01-01)


### Trivial Changes

* **deps:** bump actions/setup-node from 4.0.0 to 4.0.1 ([16d2df6](https://github.com/rvagg/branch-diff/commit/16d2df6709b1bcf64664742cafce9a6261e33cbf))

## [3.0.1](https://github.com/rvagg/branch-diff/compare/v3.0.0...v3.0.1) (2023-12-13)


### Tests

* remove 16.x and add 20.x to CI ([8f3fae2](https://github.com/rvagg/branch-diff/commit/8f3fae2050dc54e99a9c05a3bb57eee3ce4fca64))

## [3.0.0](https://github.com/rvagg/branch-diff/compare/v2.1.5...v3.0.0) (2023-12-13)


### ⚠ BREAKING CHANGES

* **deps:** bump changelog-maker from 3.2.7 to 4.0.0 (#61)

### Trivial Changes

* **deps:** bump changelog-maker from 3.2.7 to 4.0.0 ([#61](https://github.com/rvagg/branch-diff/issues/61)) ([11b8dab](https://github.com/rvagg/branch-diff/commit/11b8dabd0f77479c48daf126f70b2b8dda94f07f))

## [2.1.5](https://github.com/rvagg/branch-diff/compare/v2.1.4...v2.1.5) (2023-10-25)


### Trivial Changes

* **deps:** bump actions/checkout from 3 to 4 ([5159aee](https://github.com/rvagg/branch-diff/commit/5159aee62651cea6d11c8ea9d081887bc57984a3))
* **deps:** bump actions/setup-node from 3.8.1 to 4.0.0 ([7aee4b2](https://github.com/rvagg/branch-diff/commit/7aee4b2dd229067a8d3546b86565919047e6e660))

## [2.1.4](https://github.com/rvagg/branch-diff/compare/v2.1.3...v2.1.4) (2023-08-21)


### Trivial Changes

* **deps:** bump actions/setup-node from 3.8.0 to 3.8.1 ([650ea95](https://github.com/rvagg/branch-diff/commit/650ea95f817252c703fff6dc90032a8d4d9c8d54))

## [2.1.3](https://github.com/rvagg/branch-diff/compare/v2.1.2...v2.1.3) (2023-08-15)


### Trivial Changes

* **deps:** bump actions/setup-node from 3.7.0 to 3.8.0 ([465acae](https://github.com/rvagg/branch-diff/commit/465acaed1229ab33e98211754fbbd9ead449f3a0))

## [2.1.2](https://github.com/rvagg/branch-diff/compare/v2.1.1...v2.1.2) (2023-07-07)


### Trivial Changes

* **deps:** bump actions/setup-node from 3.6.0 to 3.7.0 ([#56](https://github.com/rvagg/branch-diff/issues/56)) ([a0c5385](https://github.com/rvagg/branch-diff/commit/a0c5385b74fe8595f74e25f159e5d4760d01293a))

## [2.1.1](https://github.com/rvagg/branch-diff/compare/v2.1.0...v2.1.1) (2023-04-10)


### Bug Fixes

* update releaser action ([#54](https://github.com/rvagg/branch-diff/issues/54)) ([31a3687](https://github.com/rvagg/branch-diff/commit/31a3687f609693ae8f7acbe8c4a0810ce3d9f52e))


### Trivial Changes

* **deps:** bump commit-stream from 1.1.0 to 2.0.1 ([aaf897f](https://github.com/rvagg/branch-diff/commit/aaf897f797598f7991b4f575108dcd446c8c3c5f))

## [2.1.0](https://github.com/rvagg/branch-diff/compare/v2.0.4...v2.1.0) (2022-09-01)


### Features

* add --user and --repo options ([#49](https://github.com/rvagg/branch-diff/issues/49)) ([7130ec9](https://github.com/rvagg/branch-diff/commit/7130ec9960faeed0871abee5dd5b03cc14473e47))

### [2.0.4](https://github.com/rvagg/branch-diff/compare/v2.0.3...v2.0.4) (2022-05-05)


### Bug Fixes

* restore label filtering ([#50](https://github.com/rvagg/branch-diff/issues/50)) ([660a71f](https://github.com/rvagg/branch-diff/commit/660a71ff39d53065c118b5262b1025daadb9641d))


### Trivial Changes

* **no-release:** bump standard from 16.0.4 to 17.0.0 ([#52](https://github.com/rvagg/branch-diff/issues/52)) ([a87c38f](https://github.com/rvagg/branch-diff/commit/a87c38f0e2611dc44ef1e73d4df66adbfd5d68a8))

### [2.0.3](https://github.com/rvagg/branch-diff/compare/v2.0.2...v2.0.3) (2022-03-02)


### Trivial Changes

* **deps:** bump actions/checkout from 2 to 3 ([#48](https://github.com/rvagg/branch-diff/issues/48)) ([000ceab](https://github.com/rvagg/branch-diff/commit/000ceabf9f142dfd34426654107d8cf7a4f3b4ba))

### [2.0.2](https://github.com/rvagg/branch-diff/compare/v2.0.1...v2.0.2) (2022-02-28)


### Bug Fixes

* require is not defined error ([#47](https://github.com/rvagg/branch-diff/issues/47)) ([be4ec56](https://github.com/rvagg/branch-diff/commit/be4ec5697cccdbfc9e95f602f69fa39015b5d70e))

### [2.0.1](https://github.com/rvagg/branch-diff/compare/v2.0.0...v2.0.1) (2022-02-26)


### Trivial Changes

* **deps:** bump actions/setup-node from 2 to 3 ([#46](https://github.com/rvagg/branch-diff/issues/46)) ([221ca14](https://github.com/rvagg/branch-diff/commit/221ca146d683711505724f73e115ffa44ffa72d3))

## [2.0.0](https://github.com/rvagg/branch-diff/compare/v1.10.5...v2.0.0) (2022-01-18)


### ⚠ BREAKING CHANGES

* switch to ESM, dedupe more code w/ changelog-maker

### Features

* switch to ESM, dedupe more code w/ changelog-maker ([df17633](https://github.com/rvagg/branch-diff/commit/df176331c82ad9d27d5325ca29b059e89c7abef3))


### Trivial Changes

* remove package-lock.json ([55f0487](https://github.com/rvagg/branch-diff/commit/55f0487b714419375b9a8482a677ead822c5104f))

### [1.10.5](https://github.com/rvagg/branch-diff/compare/v1.10.4...v1.10.5) (2021-11-04)


### Trivial Changes

* **deps:** bump changelog-maker from 2.7.2 to 2.7.3 ([abd4986](https://github.com/rvagg/branch-diff/commit/abd498623d57fb94fdc173e4763fc2033bc0c275))

### [1.10.4](https://github.com/rvagg/branch-diff/compare/v1.10.3...v1.10.4) (2021-10-25)


### Trivial Changes

* **deps:** bump changelog-maker from 2.7.1 to 2.7.2 ([766dbb9](https://github.com/rvagg/branch-diff/commit/766dbb9884cdb485d3537fc568df8c07318554d0))
* **deps:** bump split2 from 4.0.0 to 4.1.0 ([a714f13](https://github.com/rvagg/branch-diff/commit/a714f13e551352ee5cf3d036e3a7853da41d382c))

### [1.10.3](https://github.com/rvagg/branch-diff/compare/v1.10.2...v1.10.3) (2021-10-18)


### Trivial Changes

* **deps:** bump changelog-maker from 2.7.0 to 2.7.1 ([796e51e](https://github.com/rvagg/branch-diff/commit/796e51e51d38f02b26e5ad1c934d578b345a9db0))

### [1.10.2](https://github.com/rvagg/branch-diff/compare/v1.10.1...v1.10.2) (2021-10-15)


### Trivial Changes

* **deps:** bump split2 from 3.2.2 to 4.0.0 ([#35](https://github.com/rvagg/branch-diff/issues/35)) ([7281e09](https://github.com/rvagg/branch-diff/commit/7281e09090e6475019e1a5616f8819f5840ec928))

### [1.10.1](https://github.com/rvagg/branch-diff/compare/v1.10.0...v1.10.1) (2021-10-14)


### Bug Fixes

* remove build step ([302b66c](https://github.com/rvagg/branch-diff/commit/302b66c594aa938236e1fec454ef045da13cd275))


### Trivial Changes

* add auto-release workflow ([dd67a3d](https://github.com/rvagg/branch-diff/commit/dd67a3d65d829a99593aebf2abad42ed870267da))
* add dependabot config ([#30](https://github.com/rvagg/branch-diff/issues/30)) ([66ee30b](https://github.com/rvagg/branch-diff/commit/66ee30bf24b18aee0031b1a9f4352061762f7e36))
* **deps-dev:** bump standard from 16.0.3 to 16.0.4 ([6202ae5](https://github.com/rvagg/branch-diff/commit/6202ae5b59a8bb3fa24c98d2bfe17f975d8418b2))
* **deps:** bump changelog-maker from 2.5.0 to 2.6.0 ([e6f0fef](https://github.com/rvagg/branch-diff/commit/e6f0feff5cb3cfc92abf458afd64b915251dc2a6))
* **deps:** bump changelog-maker from 2.6.0 to 2.7.0 ([781c292](https://github.com/rvagg/branch-diff/commit/781c2929dbf5ec964f17f25c22d450802d061793))
* update branch references to "main" ([fa0da24](https://github.com/rvagg/branch-diff/commit/fa0da24fe321d7a7744e35e7325ffd6fc7488d2f))
* update dependencies ([3cd98d8](https://github.com/rvagg/branch-diff/commit/3cd98d8eaa73cd699f12b9bed06b3b57a5fcb744))
