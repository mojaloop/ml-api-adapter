# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [16.15.0](https://github.com/mojaloop/ml-api-adapter/compare/v16.14.0...v16.15.0) (2026-12-02)


### Features

* adding security txt to the repo ([#696](https://github.com/mojaloop/ml-api-adapter/issues/696)) ([cbbb12d](https://github.com/mojaloop/ml-api-adapter/commit/cbbb12d5c4fba9cb8bf4e0bb6a57615aa2d934b6))


### Chore

* **sbom:** update sbom [skip ci] ([db9a5b9](https://github.com/mojaloop/ml-api-adapter/commit/db9a5b9a9914b1e2dd36d759b713f8aea7ce354a))

## [16.14.0](https://github.com/mojaloop/ml-api-adapter/compare/v16.13.4...v16.14.0) (2026-11-26)


### Features

* adding sbom with current version to trigger SBOM generation … ([#695](https://github.com/mojaloop/ml-api-adapter/issues/695)) ([6f31244](https://github.com/mojaloop/ml-api-adapter/commit/6f312447f241592cc3ff5e954220fc2a965d9804))

### [16.13.4](https://github.com/mojaloop/ml-api-adapter/compare/v16.13.3...v16.13.4) (2026-11-26)


### Bug Fixes

* **iso20022:** quote NbOfTxs examples as strings ([#694](https://github.com/mojaloop/ml-api-adapter/issues/694)) ([1d1eba6](https://github.com/mojaloop/ml-api-adapter/commit/1d1eba65172a7423b5da80d55b24e9626f39ffee)), closes [#693](https://github.com/mojaloop/ml-api-adapter/issues/693)

### [16.13.3](https://github.com/mojaloop/ml-api-adapter/compare/v16.13.2...v16.13.3) (2026-11-24)


### Chore

* **deps:** pin follow-redirects at 1.16.1 and quote the Dockerfile NODE_VERSION argument ([#691](https://github.com/mojaloop/ml-api-adapter/issues/691)) ([92f5dde](https://github.com/mojaloop/ml-api-adapter/commit/92f5dde123f08b0e6bcdde6b4de441a80bf4f072))

### [16.13.2](https://github.com/mojaloop/ml-api-adapter/compare/v16.13.1...v16.13.2) (2026-10-26)


### Bug Fixes

* **notification:** read PayloadCache.isConnected as a getter ([#692](https://github.com/mojaloop/ml-api-adapter/issues/692)) ([afe6151](https://github.com/mojaloop/ml-api-adapter/commit/afe615171cc07cde741556f00928e54d51a7f6eb))

### [16.13.1](https://github.com/mojaloop/ml-api-adapter/compare/v16.13.0...v16.13.1) (2026-10-22)


### Bug Fixes

* replace inefficient regular expression in callback headers ([#690](https://github.com/mojaloop/ml-api-adapter/issues/690)) ([ad97602](https://github.com/mojaloop/ml-api-adapter/commit/ad97602b5628ef461debca7a9edda6dd8569481b))


### Chore

* **deps:** update 2 dependencies + orb, docker ([#680](https://github.com/mojaloop/ml-api-adapter/issues/680)) ([11a1932](https://github.com/mojaloop/ml-api-adapter/commit/11a19325f0b082c278cab55f7f9b3b99f16c53e3))

## [16.13.0](https://github.com/mojaloop/ml-api-adapter/compare/v16.12.3...v16.13.0) (2026-10-15)


### Features

* **notification:** switch notification consumer to Kafka flow mode ([#688](https://github.com/mojaloop/ml-api-adapter/issues/688)) ([943378d](https://github.com/mojaloop/ml-api-adapter/commit/943378d122e79c4aa00a398a3c2dc8efec1fd616))

### [16.12.3](https://github.com/mojaloop/ml-api-adapter/compare/v16.12.2...v16.12.3) (2026-10-13)


### Bug Fixes

* make Tape test suites discoverable by SonarCloud ([#686](https://github.com/mojaloop/ml-api-adapter/issues/686)) ([912b1f1](https://github.com/mojaloop/ml-api-adapter/commit/912b1f1a3ed8adad231112c548ff75155690400f))

### [16.12.2](https://github.com/mojaloop/ml-api-adapter/compare/v16.12.1...v16.12.2) (2026-10-07)


### Bug Fixes

* handle wait script promise rejections ([#685](https://github.com/mojaloop/ml-api-adapter/issues/685)) ([eb0dbb3](https://github.com/mojaloop/ml-api-adapter/commit/eb0dbb337841166b3205c9a8681b6aacacb9e03b))

### [16.12.1](https://github.com/mojaloop/ml-api-adapter/compare/v16.12.0...v16.12.1) (2026-10-06)


### Bug Fixes

* address SonarCloud code quality findings ([#682](https://github.com/mojaloop/ml-api-adapter/issues/682)) ([b0bc16e](https://github.com/mojaloop/ml-api-adapter/commit/b0bc16e5aeb2ce919aa43958e0db4ef7c9e1bfbf))

## [16.12.0](https://github.com/mojaloop/ml-api-adapter/compare/v16.11.1...v16.12.0) (2026-10-01)


### Features

* upgrade streaming lib version to add more metrics ([#683](https://github.com/mojaloop/ml-api-adapter/issues/683)) ([8e1f692](https://github.com/mojaloop/ml-api-adapter/commit/8e1f6920ae95488cb955ccad0ee529398845f7e7))

### [16.11.1](https://github.com/mojaloop/ml-api-adapter/compare/v16.11.0...v16.11.1) (2026-09-22)


### Chore

* **deps:** update brace-expansion override ([#676](https://github.com/mojaloop/ml-api-adapter/issues/676)) ([ef4f600](https://github.com/mojaloop/ml-api-adapter/commit/ef4f600e413f161d3bec669d76d4223b7fa8e373))

## [16.11.0](https://github.com/mojaloop/ml-api-adapter/compare/v16.10.1...v16.11.0) (2026-09-16)


### Features

* opt-in async offset-commit strategy for notification consumer ([#679](https://github.com/mojaloop/ml-api-adapter/issues/679)) ([100b774](https://github.com/mojaloop/ml-api-adapter/commit/100b7748bba93b4ac85b59f3cbf6b9c7d2c18fed))

### [16.10.1](https://github.com/mojaloop/ml-api-adapter/compare/v16.10.0...v16.10.1) (2026-06-29)


### Bug Fixes

* update build orb version to 2.1.3 ([#668](https://github.com/mojaloop/ml-api-adapter/issues/668)) ([3b37fe5](https://github.com/mojaloop/ml-api-adapter/commit/3b37fe5b478148731e4dc38790c137055b411b36))

## [16.10.0](https://github.com/mojaloop/ml-api-adapter/compare/v16.9.2...v16.10.0) (2026-06-16)


### Features

* make http agent configurable ([#666](https://github.com/mojaloop/ml-api-adapter/issues/666)) ([1c575fd](https://github.com/mojaloop/ml-api-adapter/commit/1c575fd0c5d7ff284b8499fa1ec30f26fe3c7045))
* validate inbound JWS + update deps and Node.js 24.15.0 ([#658](https://github.com/mojaloop/ml-api-adapter/issues/658)) ([4527f1f](https://github.com/mojaloop/ml-api-adapter/commit/4527f1fa8a5b200252bef31332d6b0f708ae7725))

### [16.9.2](https://github.com/mojaloop/ml-api-adapter/compare/v16.9.1...v16.9.2) (2026-05-02)


### Bug Fixes

* duplicate transfer notification ([#662](https://github.com/mojaloop/ml-api-adapter/issues/662)) ([de8fd71](https://github.com/mojaloop/ml-api-adapter/commit/de8fd71c17b4598391c303582ce29e75c9ffa295))

### [16.9.1](https://github.com/mojaloop/ml-api-adapter/compare/v16.9.0...v16.9.1) (2026-04-22)


### Chore

* **deps:** bump deps ([#659](https://github.com/mojaloop/ml-api-adapter/issues/659)) ([12abead](https://github.com/mojaloop/ml-api-adapter/commit/12abeadaeedcf28a31b8c0d0e2f62700e464b382))

## [16.9.0](https://github.com/mojaloop/ml-api-adapter/compare/v16.8.2...v16.9.0) (2026-04-06)


### Features

* preserve original payload for jws validation [#4437](https://github.com/mojaloop/ml-api-adapter/issues/4437) ([#651](https://github.com/mojaloop/ml-api-adapter/issues/651)) ([346b2e4](https://github.com/mojaloop/ml-api-adapter/commit/346b2e46828a750a71da581874ed13102f61906f))


### Bug Fixes

* upgrade of lodash to fix problem with npm release ([#654](https://github.com/mojaloop/ml-api-adapter/issues/654)) ([7f83cc7](https://github.com/mojaloop/ml-api-adapter/commit/7f83cc747aa3713e1957a197a3edd079b8e07e76))
* vulnerabilities of lodash ([#653](https://github.com/mojaloop/ml-api-adapter/issues/653)) ([41b58a5](https://github.com/mojaloop/ml-api-adapter/commit/41b58a52ee5955475ae646c42d15bc5ecc755b1d))


### Chore

* maintenance updates ([#635](https://github.com/mojaloop/ml-api-adapter/issues/635)) ([4e4f509](https://github.com/mojaloop/ml-api-adapter/commit/4e4f509511826521634f0c4390b0341d294ea4dc))

### [16.8.2](https://github.com/mojaloop/ml-api-adapter/compare/v16.8.1...v16.8.2) (2026-02-05)


### Chore

* dep update ([#628](https://github.com/mojaloop/ml-api-adapter/issues/628)) ([32d69cf](https://github.com/mojaloop/ml-api-adapter/commit/32d69cf9e196aa93a9168f0d11b155e090d9a7f9))

### [16.8.1](https://github.com/mojaloop/ml-api-adapter/compare/v16.8.0...v16.8.1) (2026-02-03)


### Chore

* bump dep ([#627](https://github.com/mojaloop/ml-api-adapter/issues/627)) ([4106763](https://github.com/mojaloop/ml-api-adapter/commit/41067635c6af6d25b48e6588bf5b4345198a965b))

## [16.8.0](https://github.com/mojaloop/ml-api-adapter/compare/v16.7.0...v16.8.0) (2026-01-29)


### Bug Fixes

* **csi-2030:** updated deps ([#626](https://github.com/mojaloop/ml-api-adapter/issues/626)) ([80659bd](https://github.com/mojaloop/ml-api-adapter/commit/80659bde297327dd32cfb7bdd3193083ca53a8bb))

## [16.7.0](https://github.com/mojaloop/ml-api-adapter/compare/v16.6.5...v16.7.0) (2026-01-15)


### Features

* add get forwarding functionality ([#620](https://github.com/mojaloop/ml-api-adapter/issues/620)) ([6a1ec09](https://github.com/mojaloop/ml-api-adapter/commit/6a1ec094db655a18b4984ce14f0521fd5a21c8f4))


### Chore

* **sbom:** update sbom [skip ci] ([6de0448](https://github.com/mojaloop/ml-api-adapter/commit/6de0448094358f0a4d1483b7b7ff3e7c657b8eb4))

### [16.6.5](https://github.com/mojaloop/ml-api-adapter/compare/v16.6.4...v16.6.5) (2026-01-07)


### Chore

* **sbom:** update sbom [skip ci] ([e8a1fbd](https://github.com/mojaloop/ml-api-adapter/commit/e8a1fbd764c73923efba1292aa500a76c03417a3))
* update deps ([#624](https://github.com/mojaloop/ml-api-adapter/issues/624)) ([4785cf5](https://github.com/mojaloop/ml-api-adapter/commit/4785cf5de979a22b3353d84a6f202b35104f633b))

### [16.6.4](https://github.com/mojaloop/ml-api-adapter/compare/v16.6.3...v16.6.4) (2026-01-04)


### Bug Fixes

* handle subtype mapping ([#621](https://github.com/mojaloop/ml-api-adapter/issues/621)) ([809b350](https://github.com/mojaloop/ml-api-adapter/commit/809b350be199d70f3da10c4de7dc0806719a34ef))


### Chore

* **sbom:** update sbom [skip ci] ([4a903b8](https://github.com/mojaloop/ml-api-adapter/commit/4a903b813f518f01a86d917af511d316ab97ea26))

### [16.6.3](https://github.com/mojaloop/ml-api-adapter/compare/v16.6.2...v16.6.3) (2025-12-17)


### Bug Fixes

* **csi-1997:** added process.on listeners; improved consumer healthCheck ([#619](https://github.com/mojaloop/ml-api-adapter/issues/619)) ([5a36e98](https://github.com/mojaloop/ml-api-adapter/commit/5a36e981dbbab39c4c9994391e79e639b4dbd078))


### Chore

* **sbom:** update sbom [skip ci] ([902bcbb](https://github.com/mojaloop/ml-api-adapter/commit/902bcbb5aef8237be628dd55dcae516653048a3a))

### [16.6.2](https://github.com/mojaloop/ml-api-adapter/compare/v16.6.1...v16.6.2) (2025-12-10)


### Bug Fixes

* **csi-1980:** added generateHapiRoutes to avoid hapi routes manual definition ([#617](https://github.com/mojaloop/ml-api-adapter/issues/617)) ([ec88bcb](https://github.com/mojaloop/ml-api-adapter/commit/ec88bcb78ca22908abea5290acad8a0ca521567a))


### Chore

* **sbom:** update sbom [skip ci] ([0c2ebf6](https://github.com/mojaloop/ml-api-adapter/commit/0c2ebf6245d94b5862a00e10e494d9d15a4a7d71))

### [16.6.1](https://github.com/mojaloop/ml-api-adapter/compare/v16.6.0...v16.6.1) (2025-11-02)


### Chore

* **sbom:** update sbom [skip ci] ([f70ebda](https://github.com/mojaloop/ml-api-adapter/commit/f70ebda36457a0ab0ec34f56498843a13809e116))
* update dependencies ([#612](https://github.com/mojaloop/ml-api-adapter/issues/612)) ([f2421c0](https://github.com/mojaloop/ml-api-adapter/commit/f2421c02b86a0eab64411da331db4c66c850ca6f))

## [16.6.0](https://github.com/mojaloop/ml-api-adapter/compare/v16.5.11...v16.6.0) (2025-10-27)


### Features

* **csi-1897:** add timeout to callback requests ([#610](https://github.com/mojaloop/ml-api-adapter/issues/610)) ([441b138](https://github.com/mojaloop/ml-api-adapter/commit/441b138c927d157a8cf3e17bb50afd62b7295bc5))


### Chore

* **sbom:** update sbom [skip ci] ([52168c0](https://github.com/mojaloop/ml-api-adapter/commit/52168c0f4cffc90f76f4b8f00bbb517e57f07f8b))

### [16.5.11](https://github.com/mojaloop/ml-api-adapter/compare/v16.5.10...v16.5.11) (2025-10-06)


### Chore

* bump deps ([#609](https://github.com/mojaloop/ml-api-adapter/issues/609)) ([53f0028](https://github.com/mojaloop/ml-api-adapter/commit/53f0028fe9f2a36642862bb42986ad4252bbfe9f))
* **sbom:** update sbom [skip ci] ([2f7fe3b](https://github.com/mojaloop/ml-api-adapter/commit/2f7fe3bb3c21219efd5cd827cdd7b75c021dc72d))

### [16.5.10](https://github.com/mojaloop/ml-api-adapter/compare/v16.5.9...v16.5.10) (2025-09-10)


### Chore

* bump metrics for app critical metrics ([#605](https://github.com/mojaloop/ml-api-adapter/issues/605)) ([9498daf](https://github.com/mojaloop/ml-api-adapter/commit/9498daf598d351445afc3fee78873551083c1a51))
* **sbom:** update sbom [skip ci] ([982a475](https://github.com/mojaloop/ml-api-adapter/commit/982a47590382668dba591a1a6fa95afe0c6d0725))

### [16.5.9](https://github.com/mojaloop/ml-api-adapter/compare/v16.5.8...v16.5.9) (2025-07-24)


### Chore

* fix vuls and update deps ([#604](https://github.com/mojaloop/ml-api-adapter/issues/604)) ([5a83dfa](https://github.com/mojaloop/ml-api-adapter/commit/5a83dfafa350ff13b186105a1b12b251b11ae411))
* **sbom:** update sbom [skip ci] ([3b266a4](https://github.com/mojaloop/ml-api-adapter/commit/3b266a4458deb6eb26fb0f73542261d564fb5150))

### [16.5.8](https://github.com/mojaloop/ml-api-adapter/compare/v16.5.7...v16.5.8) (2025-07-21)


### Bug Fixes

* **csi-1625:** improved error logs ([#600](https://github.com/mojaloop/ml-api-adapter/issues/600)) ([4bca47a](https://github.com/mojaloop/ml-api-adapter/commit/4bca47ae843d62ced2eb59e59bb1401bbc6bcbfb))


### Chore

* **sbom:** update sbom [skip ci] ([c0fb6ed](https://github.com/mojaloop/ml-api-adapter/commit/c0fb6ed416d7ae53230dec30d620f3312673f19b))

### [16.5.7](https://github.com/mojaloop/ml-api-adapter/compare/v16.5.6...v16.5.7) (2025-07-17)


### Chore

* update orb version ([#596](https://github.com/mojaloop/ml-api-adapter/issues/596)) ([f08a3e7](https://github.com/mojaloop/ml-api-adapter/commit/f08a3e7fb4dd51badc1ca3fb6df8444e0195d9f1))

### [16.5.6](https://github.com/mojaloop/ml-api-adapter/compare/v16.5.5...v16.5.6) (2025-07-11)


### Chore

* **sbom:** update sbom-v16.5.5.csv [skip ci] ([1b6203d](https://github.com/mojaloop/ml-api-adapter/commit/1b6203d396039c17720614b6d7e0cf6be885b0a1))
* use mysql2 dialect ([#599](https://github.com/mojaloop/ml-api-adapter/issues/599)) ([1a75f32](https://github.com/mojaloop/ml-api-adapter/commit/1a75f323ebdd9cf41d331dc1a17d823f12c33226))

### [16.5.5](https://github.com/mojaloop/ml-api-adapter/compare/v16.5.3...v16.5.5) (2025-07-11)


### Chore

* bump deps ([#597](https://github.com/mojaloop/ml-api-adapter/issues/597)) ([5cda23a](https://github.com/mojaloop/ml-api-adapter/commit/5cda23a1a8259d06f21a3537a30a8308a0682af6))
* **sbom:** update sbom-v16.5.4.csv [skip ci] ([7beee74](https://github.com/mojaloop/ml-api-adapter/commit/7beee747995340b3465407fccd6b36a8f5b2a535))
* update dependencies ([#598](https://github.com/mojaloop/ml-api-adapter/issues/598)) ([ba08fd0](https://github.com/mojaloop/ml-api-adapter/commit/ba08fd02bf64a9d72e906aaf996de79480c7876a))

### [16.5.4](https://github.com/mojaloop/ml-api-adapter/compare/v16.5.3...v16.5.4) (2025-07-11)


### Chore

* update deps ([d575192](https://github.com/mojaloop/ml-api-adapter/commit/d575192db0482ea74e5bfef6b2a73dbd9498361d))

### [16.5.3](https://github.com/mojaloop/ml-api-adapter/compare/v16.5.2...v16.5.3) (2025-06-16)


### Chore

* **sbom:** add initial sbom ([#593](https://github.com/mojaloop/ml-api-adapter/issues/593)) ([18fd4b3](https://github.com/mojaloop/ml-api-adapter/commit/18fd4b37cd8a8494697705cf30da59a636a33ee9))
* **sbom:** update sbom-v16.5.2.csv [skip ci] ([c3c2c7d](https://github.com/mojaloop/ml-api-adapter/commit/c3c2c7d65a783defa059f9c4b453f3bd45775a94))

### [16.5.2](https://github.com/mojaloop/ml-api-adapter/compare/v16.5.1...v16.5.2) (2025-06-15)


### Chore

* bump deps for rdkafka ([#592](https://github.com/mojaloop/ml-api-adapter/issues/592)) ([b9b854c](https://github.com/mojaloop/ml-api-adapter/commit/b9b854c13d4808e54cbaba236b6de487d738ecce))

### [16.5.1](https://github.com/mojaloop/ml-api-adapter/compare/v16.5.0...v16.5.1) (2025-06-10)


### Chore

* **csi-1562:** updated central-services-shared getEndpoint ([#589](https://github.com/mojaloop/ml-api-adapter/issues/589)) ([7bbd072](https://github.com/mojaloop/ml-api-adapter/commit/7bbd072f04190ba5e109d82e58903b5034b54f03))

## [16.5.0](https://github.com/mojaloop/ml-api-adapter/compare/v16.4.3...v16.5.0) (2025-05-29)


### Features

* bump up the node version to v22.15.1 ([#588](https://github.com/mojaloop/ml-api-adapter/issues/588)) ([e2d6567](https://github.com/mojaloop/ml-api-adapter/commit/e2d65675b688e1046e1eda6d08167463faa7d00d))

### [16.4.3](https://github.com/mojaloop/ml-api-adapter/compare/v16.4.2...v16.4.3) (2025-04-15)


### Chore

* **csi-1348:** use updated @mojaloop/sdk-standard-components ([#585](https://github.com/mojaloop/ml-api-adapter/issues/585)) ([ade587f](https://github.com/mojaloop/ml-api-adapter/commit/ade587f442d7efac9963dbc7dd6b99eb0f22f43f))

### [16.4.2](https://github.com/mojaloop/ml-api-adapter/compare/v16.4.1...v16.4.2) (2025-04-01)


### Bug Fixes

* rename metrics to avoid conflict with central ledger ([#584](https://github.com/mojaloop/ml-api-adapter/issues/584)) ([5d34f1f](https://github.com/mojaloop/ml-api-adapter/commit/5d34f1f7d00719ca1a4aa47246fdcd26519d8624))

### [16.4.1](https://github.com/mojaloop/ml-api-adapter/compare/v16.4.0...v16.4.1) (2025-03-27)


### Chore

* **csi-1321:** update deps, and transformation tests ([#582](https://github.com/mojaloop/ml-api-adapter/issues/582)) ([daff7cb](https://github.com/mojaloop/ml-api-adapter/commit/daff7cb2c6299f0942db1538bb4271684f6eaefb))

## [16.4.0](https://github.com/mojaloop/ml-api-adapter/compare/v16.3.2...v16.4.0) (2025-03-26)


### Features

* update dependencies to latest versions ([#583](https://github.com/mojaloop/ml-api-adapter/issues/583)) ([d1fd0cf](https://github.com/mojaloop/ml-api-adapter/commit/d1fd0cfafd306ed8a56d9bd982bff10978bc207d))

### [16.3.2](https://github.com/mojaloop/ml-api-adapter/compare/v16.3.1...v16.3.2) (2025-03-13)


### Bug Fixes

* improve error handling for invalid messages and batch processing ([#581](https://github.com/mojaloop/ml-api-adapter/issues/581)) ([859c754](https://github.com/mojaloop/ml-api-adapter/commit/859c7542c903a34b43575e465d41d29988e5657e))

### [16.3.1](https://github.com/mojaloop/ml-api-adapter/compare/v16.3.0...v16.3.1) (2025-03-07)


### Chore

* update-event-sdk ([#580](https://github.com/mojaloop/ml-api-adapter/issues/580)) ([7639e03](https://github.com/mojaloop/ml-api-adapter/commit/7639e034dbac4a0830f08e1c88deb843e52575d7))

## [16.3.0](https://github.com/mojaloop/ml-api-adapter/compare/v16.2.0...v16.3.0) (2025-03-06)


### Features

* **csi-1252:** updated central-services-shared to log error details ([#579](https://github.com/mojaloop/ml-api-adapter/issues/579)) ([0c3ab85](https://github.com/mojaloop/ml-api-adapter/commit/0c3ab856a0c1b5210979b911630e5c223ef44828))

## [16.2.0](https://github.com/mojaloop/ml-api-adapter/compare/v16.1.1...v16.2.0) (2025-03-03)


### Features

* **csi-1194:** add audit query tags ([#575](https://github.com/mojaloop/ml-api-adapter/issues/575)) ([f7bcb5a](https://github.com/mojaloop/ml-api-adapter/commit/f7bcb5a999718f856f7f45c92fdc9be959f742c8))

### [16.1.1](https://github.com/mojaloop/ml-api-adapter/compare/v16.1.0...v16.1.1) (2025-02-25)


### Chore

* maintenance updates ([#576](https://github.com/mojaloop/ml-api-adapter/issues/576)) ([f33546c](https://github.com/mojaloop/ml-api-adapter/commit/f33546c261c824b940b4cf82f35659233e980373))

## [16.1.0](https://github.com/mojaloop/ml-api-adapter/compare/v16.0.3...v16.1.0) (2025-02-21)


### Features

* **csi-1161:** enabled otel for kafka ([#574](https://github.com/mojaloop/ml-api-adapter/issues/574)) ([4775d46](https://github.com/mojaloop/ml-api-adapter/commit/4775d46853e0ece23543ed5d9d81406355df3c9f))

### [16.0.3](https://github.com/mojaloop/ml-api-adapter/compare/v16.0.2...v16.0.3) (2025-02-04)


### Chore

* update build orb to version 1.0.50 and add context to workflow ([#573](https://github.com/mojaloop/ml-api-adapter/issues/573)) ([0959311](https://github.com/mojaloop/ml-api-adapter/commit/0959311681a0bc9391cc991278ff590a06389e4b))

### [16.0.2](https://github.com/mojaloop/ml-api-adapter/compare/v16.0.1...v16.0.2) (2025-01-28)


### Chore

* maintenance updates ([#572](https://github.com/mojaloop/ml-api-adapter/issues/572)) ([57f1e68](https://github.com/mojaloop/ml-api-adapter/commit/57f1e68ab314eacfa779a0bb65ee7a378397a17b))

### [16.0.1](https://github.com/mojaloop/ml-api-adapter/compare/v16.0.0...v16.0.1) (2025-01-20)


### Chore

* bump deps for date validation ([#571](https://github.com/mojaloop/ml-api-adapter/issues/571)) ([999ad03](https://github.com/mojaloop/ml-api-adapter/commit/999ad031b8080810f34e06f8506cbe26ac0ad63e))

## [16.0.0](https://github.com/mojaloop/ml-api-adapter/compare/v15.0.1...v16.0.0) (2025-01-18)


### ⚠ BREAKING CHANGES

* add option to handle iso20022 requests (#564)

### Features

* add option to handle iso20022 requests ([#564](https://github.com/mojaloop/ml-api-adapter/issues/564)) ([2dea0bd](https://github.com/mojaloop/ml-api-adapter/commit/2dea0bd391f6453e8a340832f448e60958f5ab64)), closes [mojaloop/#3574](https://github.com/mojaloop/project/issues/3574)

### [15.0.1](https://github.com/mojaloop/ml-api-adapter/compare/v15.0.0...v15.0.1) (2025-01-09)


### Chore

* fix vulnerabilities, update deps ([#570](https://github.com/mojaloop/ml-api-adapter/issues/570)) ([6da93a9](https://github.com/mojaloop/ml-api-adapter/commit/6da93a9941991d7ef512b54bb2786c2c111a8bed))

## [15.0.0](https://github.com/mojaloop/ml-api-adapter/compare/v14.0.7...v15.0.0) (2024-12-06)


### ⚠ BREAKING CHANGES

* fx and interscheme implementation (#534)

### Features

* fx and interscheme implementation ([#534](https://github.com/mojaloop/ml-api-adapter/issues/534)) ([b270825](https://github.com/mojaloop/ml-api-adapter/commit/b270825ed0f16760d8ffa5acb43063bb980177fc)), closes [mojaloop/#3574](https://github.com/mojaloop/project/issues/3574)

### [14.0.7](https://github.com/mojaloop/ml-api-adapter/compare/v14.0.6...v14.0.7) (2024-06-11)


### Chore

* dependency updates to address security patches ([#528](https://github.com/mojaloop/ml-api-adapter/issues/528)) ([29a8caa](https://github.com/mojaloop/ml-api-adapter/commit/29a8caad4394407698637a06334da11e62b494d4))
* **deps:** Bump @apidevtools/json-schema-ref-parser from 11.1.0 to 11.6.2 ([#526](https://github.com/mojaloop/ml-api-adapter/issues/526)) ([035e9b1](https://github.com/mojaloop/ml-api-adapter/commit/035e9b147dcc14641ecde5c8c49bf9f9d065f3fb))

### [14.0.6](https://github.com/mojaloop/ml-api-adapter/compare/v14.0.5...v14.0.6) (2024-05-17)


### Bug Fixes

* stack-overflow and date validation ([#525](https://github.com/mojaloop/ml-api-adapter/issues/525)) ([38d79b1](https://github.com/mojaloop/ml-api-adapter/commit/38d79b1ee5be6c16d163b897e850980e0dc0d3ab))

### [14.0.5](https://github.com/mojaloop/ml-api-adapter/compare/v14.0.4...v14.0.5) (2023-11-07)


### Bug Fixes

* **mojaloop/#3615:** upgrade dependencies ([#516](https://github.com/mojaloop/ml-api-adapter/issues/516)) ([87084d3](https://github.com/mojaloop/ml-api-adapter/commit/87084d3ecc4d734dc3724880e41644d546e56a62)), closes [mojaloop/#3615](https://github.com/mojaloop/project/issues/3615)


### Chore

* added .versionrc [skip ci] ([#515](https://github.com/mojaloop/ml-api-adapter/issues/515)) ([7126728](https://github.com/mojaloop/ml-api-adapter/commit/7126728a4a952befb31650f37a7ea7641ea1a436))

### [14.0.4](https://github.com/mojaloop/ml-api-adapter/compare/v14.0.3...v14.0.4) (2023-09-04)

### [14.0.3](https://github.com/mojaloop/ml-api-adapter/compare/v14.0.2...v14.0.3) (2023-09-04)

### [14.0.2](https://github.com/mojaloop/ml-api-adapter/compare/v14.0.1...v14.0.2) (2023-08-28)


### Bug Fixes

* **mojaloop/#3470:** pull in performance improved central-services-shared ([#512](https://github.com/mojaloop/ml-api-adapter/issues/512)) ([ca37d10](https://github.com/mojaloop/ml-api-adapter/commit/ca37d101510e5354e11f6f6be09144644109a00a)), closes [mojaloop/#3470](https://github.com/mojaloop/project/issues/3470)

### [14.0.1](https://github.com/mojaloop/ml-api-adapter/compare/v14.0.0...v14.0.1) (2023-08-11)


### Bug Fixes

* change consume message log line to debug ([#510](https://github.com/mojaloop/ml-api-adapter/issues/510)) ([95d20ae](https://github.com/mojaloop/ml-api-adapter/commit/95d20aed82477e804df5c11c7368b70bc276ee26))

## [14.0.0](https://github.com/mojaloop/ml-api-adapter/compare/v13.0.0...v14.0.0) (2022-05-23)


### ⚠ BREAKING CHANGES

* **mojaloop/#2092:** Major version bump for node v16 LTS support, re-structuring of project directories to align to core Mojaloop repositories and docker image now uses `/opt/app` instead of `/opt/ml-api-adapter` which will impact config/secret mounts.

### Features

* **mojaloop/#2092:** upgrade nodeJS version for core services ([#501](https://github.com/mojaloop/ml-api-adapter/issues/501)) ([bcf0b6d](https://github.com/mojaloop/ml-api-adapter/commit/bcf0b6d021e04ac36e28cfea1d92c2056b590026)), closes [mojaloop/#2092](https://github.com/mojaloop/project/issues/2092)

## [13.0.0](https://github.com/mojaloop/ml-api-adapter/compare/v12.3.0...v13.0.0) (2022-03-03)


### ⚠ BREAKING CHANGES

* **mojaloop/#2704:** - Config PROTOCOL_VERSIONS.CONTENT has now been modified to support backward compatibility for minor versions (i.e. v1.0 & 1.1) as follows:

> ```
>   "PROTOCOL_VERSIONS": {
>     "CONTENT": "1.1", <-- used when generating messages from the "SWITCH", and validate incoming FSPIOP API requests/callbacks CONTENT-TYPE headers
>     "ACCEPT": {
>       "DEFAULT": "1", <-- used when generating messages from the "SWITCH"
>       "VALIDATELIST": [ <-- used to validate incoming FSPIOP API requests/callbacks ACCEPT headers
>         "1",
>         "1.0",
>         "1.1"
>       ]
>     }
>   },
> ```
> 
> to be consistent with the ACCEPT structure as follows:
> 
> ```
>   "PROTOCOL_VERSIONS": {
>     "CONTENT": {
>       "DEFAULT": "1.1", <-- used when generating messages from the "SWITCH"
>       "VALIDATELIST": [ <-- used to validate incoming FSPIOP API requests/callbacks CONTENT-TYPE headers
>         "1.1",
>         "1.0"
>       ]
>     },
>     "ACCEPT": {
>       "DEFAULT": "1", <-- used when generating messages from the "SWITCH"
>       "VALIDATELIST": [ <-- used to validate incoming FSPIOP API requests/callbacks ACCEPT headers
>         "1",
>         "1.0",
>         "1.1"
>       ]
>     }
>   },
> ```

### Features

* **mojaloop/#2704:** core-services support for non-breaking backward api compatibility ([#496](https://github.com/mojaloop/ml-api-adapter/issues/496)) ([5928511](https://github.com/mojaloop/ml-api-adapter/commit/5928511dcb9780d8c9751bc22322e1f0331ef6e3)), closes [mojaloop/#2704](https://github.com/mojaloop/project/issues/\2704)

## [12.3.0](https://github.com/mojaloop/ml-api-adapter/compare/v12.2.0...v12.3.0) (2022-02-25)


### Features

* added ssl Support ([#494](https://github.com/mojaloop/ml-api-adapter/issues/494)) ([86cf167](https://github.com/mojaloop/ml-api-adapter/commit/86cf167de454d24422109c2c425491ed182a2789))

## [12.2.0](https://github.com/mojaloop/ml-api-adapter/compare/v12.1.0...v12.2.0) (2022-02-22)


### Features

* **mojaloop/project#2556:** implement patch notification for failure scenarios ([#492](https://github.com/mojaloop/ml-api-adapter/issues/492)) ([026f764](https://github.com/mojaloop/ml-api-adapter/commit/026f764e26f8e9caefb1b0d222469aadad326a6c)), closes [mojaloop/project#2556](https://github.com/mojaloop/project/issues/2556) [#2697](https://github.com/mojaloop/ml-api-adapter/issues/2697)

## [12.1.0](https://github.com/mojaloop/ml-api-adapter/compare/v12.0.0...v12.1.0) (2021-12-14)


### Features

* **mojaloop/#2608:** injected resource versions config for outbound requests ([#490](https://github.com/mojaloop/ml-api-adapter/issues/490)) ([d46a05b](https://github.com/mojaloop/ml-api-adapter/commit/d46a05ba3d0573ad84beaca60667b1aa1d4b0445)), closes [mojaloop/#2608](https://github.com/mojaloop/project/issues/\2608)

## [12.0.0](https://github.com/mojaloop/ml-api-adapter/compare/v11.2.0...v12.0.0) (2021-11-11)


### ⚠ BREAKING CHANGES

* **mojaloop/#2536:** Forcing a major version change for awareness of the config changes. The `LIB_RESOURCE_VERSIONS` env var is now deprecated, and this is now also controlled by the PROTOCOL_VERSIONS config in the default.json. This has been done for consistency between all API services going forward and unifies the config for both inbound and outbound Protocol API validation/transformation features.

### Bug Fixes

* **#2557:** error notification to payer fsp, header for source having  wrong value ([#488](https://github.com/mojaloop/ml-api-adapter/issues/488)) ([42f079f](https://github.com/mojaloop/ml-api-adapter/commit/42f079f10ab30588b9403c5fcfca5f26364701a3)), closes [#2557](https://github.com/mojaloop/ml-api-adapter/issues/2557)
* **mojaloop/#2536:** fspiop api version negotiation not handled by transfers service ([#487](https://github.com/mojaloop/ml-api-adapter/issues/487)) ([c4d6b45](https://github.com/mojaloop/ml-api-adapter/commit/c4d6b45605606f06cde0a4cbeb76a9470c76c23b)), closes [mojaloop/#2536](https://github.com/mojaloop/project/issues/\2536)
