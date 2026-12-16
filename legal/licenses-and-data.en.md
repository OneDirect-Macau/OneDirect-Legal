<link rel="stylesheet" href="../assets/css/style.css">

<a id="top"></a>

<p align="right">
  <a href="./licenses-and-data.en.md"><strong>English (UK)</strong></a> ·
  <a href="./licenses-and-data.pt.md">Português</a> ·
  <a href="./licenses-and-data.zh.md">繁體中文</a> ·
  <a href="../README.md">Repository Home</a>
</p>

<p align="center">
  <img src="../assets/readme/licenses-banner.en.png" alt="OneDirect Licenses &amp; Data banner" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Version-1.0-0b0d10?style=flat-square" alt="Version 1.0" />
  <img src="https://img.shields.io/badge/Effective%3A-2026--12--15-1457d9?style=flat-square" alt="Effective: 2026-12-15" />
  <img src="https://img.shields.io/badge/Jurisdiction-Macau%20SAR-343a43?style=flat-square" alt="Jurisdiction: Macau SAR" />
  <img src="https://img.shields.io/badge/Governing-EN%20%26%20PT-0c3fa6?style=flat-square" alt="Governing: EN &amp; PT" />
</p>

<div class="legal-content markdown-document" markdown="1">

> **Governing Language Notice — The English and Portuguese versions shall prevail.** The English (`.en.md`) and Portuguese (`.pt.md`) versions of this notice are the authoritative legal versions. The Traditional Chinese (`.zh.md`) version is provided for reference and convenience only. In the event of any ambiguity, conflict, or inconsistency between the Traditional Chinese version and the English or Portuguese version, the English and Portuguese versions shall prevail. If a discrepancy remains between the English and Portuguese versions, the Portuguese version shall prevail in Macau, except where mandatory law or the controlling open-source licence provides otherwise. The official English license texts in Appendices A and B control their respective licences and are not modified by any translation.

This notice explains the intellectual-property boundary, repository-level licensing, third-party software attribution, public transit data provenance, redistribution obligations, and enforcement process applicable to OneDirect. It is part of the Legal and Help Center and should be read with the [Terms of Service](terms-of-service.en.md) and the [Privacy Policy](privacy-policy.en.md). OneDirect is an independent project. It is not the Macau Special Administrative Region Government, the Transport Bureau (DSAT), TCM, Transmac, the Macao LRT company, MTR, Mapbox, OpenStreetMap, or any other transport or mapping operator. References to those names describe sources, technologies, or legal boundaries and do not imply approval, sponsorship, partnership, or official status.

<div class="toc-box" markdown="1">
<h4>Complete Table of Contents</h4>
<ol>
<li><a href="#en-1">1. Scope, Identity, Definitions, and Interpretation</a></li>
<li><a href="#en-2">2. Copyright Ownership and Repository Licensing Boundaries</a></li>
<li><a href="#en-3">3. MIT License for Original Legal-Site Materials</a></li>
<li><a href="#en-4">4. Existing OneDirect Software and Open Data Repositories</a></li>
<li><a href="#en-5">5. Third-Party Application, Interface, and Build Components</a></li>
<li><a href="#en-6">6. Transitive Dependencies, Platform Binaries, and Map Libraries</a></li>
<li><a href="#en-7">7. License Compatibility, Notices, SPDX, and Source Availability</a></li>
<li><a href="#en-8">8. DSAT and Public Bus Data Attribution</a></li>
<li><a href="#en-9">9. Macau LRT, Map Services, and Geospatial Attribution</a></li>
<li><a href="#en-10">10. Intellectual Property under Macau Law</a></li>
<li><a href="#en-11">11. Trademarks, Branding, Nominative Use, and Rights Complaints</a></li>
<li><a href="#en-12">12. Redistribution, Modification, Commercial Use, and Compliance</a></li>
<li><a href="#en-13">13. Data Protection, Cybersecurity, and Road-Safety Boundaries</a></li>
<li><a href="#en-14">14. Warranty, Liability, Enforcement, and Corrections</a></li>
<li><a href="#en-15">15. General Provisions, Governing Law, Jurisdiction, and Language</a></li>
</ol>
</div>

<a id="en-1"></a>

### 1. Scope, Identity, Definitions, and Interpretation

**1.1 Purpose and responsible project.** This notice records the licensing and attribution position of the independent OneDirect project for its Legal and Help Center publication and for the separate OneDirect software and open-data materials to which it refers. OneDirect is an open-source, account-free multimodal transit-navigation project for Macau covering public buses, the Macao Light Rapid Transit, and walking connections. It is not a government information office, transport regulator, concessionaire, LRT operator, mapping company, or legal adviser. This notice is a public technical and legal attribution record; it does not create an official agency relationship, a warranty of title, or a lawyer-client relationship.

**1.2 Definitions.** In this notice:

(a) "**Original Legal-Site Materials**" means the original templates, layouts, stylesheets, navigation structures, scripts, icons, and original text prepared by OneDirect contributors specifically for this independent Legal and Help Center repository, excluding separately marked third-party components, upstream transit data, map tiles, service names, and trademarks.

(b) "**OneDirect Software**" means original OneDirect source code, modules, libraries, interfaces, algorithms, tests, schemas, and documentation distributed in a repository that identifies its own licence, including the separate public OneDirect-Open-Source repository where applicable.

(c) "**OneDirect Open Data**" means the original selection, arrangement, schema, normalisation, indexing, corrections, calculated geometry, documentation, and structured JSON or catalogue files prepared by OneDirect contributors from lawful sources and published under a repository-specific licence, including the separate public OneDirect-Open-Data repository where applicable. It does not mean that OneDirect owns the underlying official transit facts or upstream records.

(d) "**Third-Party Component**" means software, a dependency, a binary, a font, an icon set, a map renderer, a data field, a trademark, a tile, or another work owned or licensed by a person other than the OneDirect contributors.

(e) "**Upstream Data**" means information originating from DSAT, a public bus operator, the Macao LRT company, an operator announcement, a mapping provider, OpenStreetMap, or another public or licensed source before OneDirect transforms or compiles it.

(f) "**Distribution**" means providing a copy of covered material to another person or system, including publication in a repository, a website bundle, an application package, an archive, a container image, or a compiled release.

(g) "**Modification**" means changing, translating, adapting, combining, recalculating, generating, or producing a derivative of covered material in a way that creates a changed file or a new work, as determined by the controlling licence.

(h) "**SPDX Identifier**" means an identifier such as `MIT`, `Apache-2.0`, `MPL-2.0`, `BSD-3-Clause`, `BSD-2-Clause`, `ISC`, or `0BSD` used to describe a licence in a standard machine-readable form.

(i) "**Upstream Official Transit Data**" means official route, stop, station, timetable, service-notice, geometry-source, or similar transit facts and records published by DSAT, a bus operator, the LRT company, MTR, or another public authority or operator. Those facts and upstream records are not OneDirect original code, and any rights in them remain with their respective owners, subject to the limits of applicable law.

(j) "**OneDirect Structured Catalogue**" means the schema, selection, arrangement, normalised identifiers, indexing, corrections, calculated geometry, metadata, and structured JSON or catalogue compilation produced by OneDirect contributors. It is licensed under the relevant OneDirect repository licence only to the extent the contributors are entitled to license it, and does not transfer or relicense Upstream Official Transit Data.

(k) "**Public Repository Path**" means the publication name and location of the separate repository actually made available for public access, such as OneDirect-Open-Data or OneDirect-Open-Source, rather than a local development folder name that is not itself published.

**1.3 Hierarchy of controlling documents and conflicting notices.** In the event of conflict, the following order governs to the extent of the inconsistency: (a) mandatory law; (b) the actual licence text, copyright notice, and NOTICE terms distributed with the specific work; (c) a file-level SPDX identifier or source header that expressly states a different licence; (d) the repository's `LICENSE`, manifest, or release notice; and (e) the explanatory summary on this page. The appendices reproduce the canonical English MIT License and Apache License 2.0 texts. A translation of a licence summary does not amend the official licence text, and an explanatory sentence in this notice does not narrow a permission that the controlling licence expressly grants.

If a single file, package, or release contains conflicting licence notices, SPDX identifiers, NOTICE statements, third-party terms, or a statement that cannot be reconciled with the actual source, OneDirect must suspend further public redistribution of that file, package, or release until the provenance and controlling licence have been verified in writing. The project must correct, remove, or replace the conflicting material before resuming distribution; no permission is inferred from the existence of a public file or from silence during the verification period.

**1.4 No legal advice and no universal clearance.** This notice explains the project's intended licensing boundary, but it does not determine whether a particular third-party use, commercial product, database right, trade secret, privacy obligation, consumer rule, or map-service condition applies in a user's jurisdiction. A distributor remains responsible for its own legal review, notices, privacy impact, security, and compliance even where the underlying code is open source.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="en-2"></a>

### 2. Copyright Ownership and Repository Licensing Boundaries

**2.1 OneDirect materials are protected works.** Copyright and related rights in original OneDirect materials—including the Legal and Help Center's original templates and writing, software architecture, source code, routing and search logic, interface designs, diagrams, visual elements, documentation, and original editorial content—belong to the OneDirect contributors or the applicable third-party rightsholder and are protected, where applicable, by the Copyright and Related Rights Regime (Decree-Law No. 43/99/M) and other applicable law. Public visibility of a repository does not put its contents in the public domain, waive moral rights, or grant rights beyond the applicable licence.

**2.2 Repository-by-repository licensing.** OneDirect is organised into more than one publication boundary, and each boundary may carry a different licence. Public repository names control the published location; a local development folder name is not a substitute for the actual published repository.

(a) **Legal and Help Center.** Unless a specific file states otherwise, Original Legal-Site Materials in this independent repository are licensed under the MIT License reproduced in Appendix A and in the repository root `LICENSE`.

(b) **OneDirect-Open-Source.** The separate public OneDirect-Open-Source software publication contains Apache License 2.0 files with SPDX identifier `Apache-2.0` and the notice "Copyright 2026 OneDirect contributors" for the original software packages, modules, interfaces, tests, schemas, and documentation it publishes. Its own repository `LICENSE`, NOTICE, file headers, and release manifest control.

(c) **OneDirect-Open-Data.** The separate public OneDirect-Open-Data publication contains an Apache License 2.0 file for the original structured catalogues, JSON files, selection, normalisation, indexing, corrections, calculated geometry, metadata, and documentation that its contributors are entitled to license. It does not claim ownership of, or relicense, Upstream Official Transit Data from DSAT, a bus operator, the LRT company, MTR, or another source. Upstream facts and records remain subject to the source's terms and rights.

(d) **Local working directories.** Working folder names used during development, including any folder under a private worktree, are not public repository paths and do not change the licence of a file. A downstream user must verify the actual public repository name, commit, tag, manifest, and `LICENSE` before redistribution.

(e) **Other OneDirect publications.** A future repository may use Apache-2.0, MIT, MPL-2.0, or another licence stated in its own files. A mention on this page does not override that repository's licence.

**2.3 File-level exceptions and third-party material.** A file can contain its own copyright header, SPDX identifier, NOTICE, or third-party attribution. When a file expressly states a different licence, the file-level licence controls that file to the extent indicated. A third-party component remains governed by its own licence even if it is bundled with OneDirect code. A proprietary logo, private credential, internal endpoint, map tile, paid dataset, or operator mark must not be treated as open source merely because other material in the same folder is open source.

**2.4 No automatic relicensing or merger.** Displaying MIT, Apache-2.0, MPL-2.0, BSD, ISC, or proprietary components in one interface does not merge their copyright owners, change their licence terms, expand the permissions of one licence, or convert one licence into another. The MIT Licence does not make an Apache-2.0 package MIT, and Apache-2.0 does not make an upstream DSAT or operator dataset Apache-2.0. Each component and each upstream right must be traced to its own source and licence.

**2.5 Assets that are not licensed by this repository.** The MIT Licence in this repository does not apply to, and must not be represented as applying to, DSAT publications, bus-operator timetables or marks, LRT notices, Mapbox tiles or services, OpenStreetMap data or tile-service resources, GitHub services, app-store content, fonts or icons owned by third parties, or any proprietary material that the contributor is not entitled to license. A public link or an openly accessible page is not by itself a licence to copy, scrape, republish, or use data commercially.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="en-3"></a>

### 3. MIT License for Original Legal-Site Materials

**3.1 The grant.** Subject to Section 2 and the controlling licence, OneDirect grants permission, free of charge, to any person obtaining a copy of the Original Legal-Site Materials to deal in the materials without restriction, including the rights to use, copy, modify, merge, publish, distribute, sublicense, and sell copies, subject to the conditions in the MIT License. The grant covers original templates, layouts, styles, scripts, navigation code, and original writing identified as part of this independent Legal and Help Center publication.

**3.2 Attribution condition.** The central condition of the MIT License is that the copyright notice and permission notice—including the warranty disclaimer—must be included in all copies or substantial portions of the covered materials. A redistributor should include the root `LICENSE` file or an equivalent readable copy in the distribution, keep the copyright line "Copyright (c) 2026 OneDirect contributors", and ensure that a modified copy does not imply that OneDirect authored, approved, or endorsed the modification.

**3.3 Permitted modifications and commercial use.** A person may adapt the legal site into another language, change its styles, add sections, combine it with another static site, host it on a different service, or use it in a commercial publication, provided the MIT conditions are satisfied and no third-party or trademark right is violated. The MIT License does not require a contributor to disclose proprietary modifications, but it does require retention of the applicable notice. A modified site should identify material changes where doing so prevents confusion about the source or legal effect.

**3.4 No endorsement and no trademark licence.** The MIT License grants copyright permission; it does not grant permission to use the OneDirect name, logo, or other marks as the branding of an unrelated product, and it does not permit a redistributor to claim official status. A factual statement such as "based on the OneDirect Legal and Help Center, licensed under MIT" is normally compatible with accurate attribution, whereas "OneDirect Official Legal Center" for an unauthorised fork is misleading. Mandatory law and the separate trademark section control the final assessment.

**3.5 Redistribution steps for the site.** A practical compliance workflow is:

(a) retain this repository's `LICENSE` file and the copyright notice;

(b) preserve the MIT notice in the redistributed source package, accessible website bundle, or archive;

(c) mark material changes in a `CHANGELOG`, release note, or repository commit history;

(d) remove or replace any third-party mark, map tile, or upstream material that the redistributor is not entitled to redistribute;

(e) do not describe a modified site as an official OneDirect or Macau SAR Government publication; and

(f) if a downstream redistributor changes the content of a legal document or applies it to a different jurisdiction, the redistributor must update or remove the original language-precedence and jurisdiction statements as appropriate, mark the result clearly as a modified version, and state who prepared the modification. The redistributor must not retain a statement that English and Portuguese versions prevail, or that Macau courts have exclusive jurisdiction, if that statement no longer accurately describes the modified document. The MIT License permits the modification but does not make the modified document an official OneDirect legal text or transfer the OneDirect name or marks.

**3.6 Exclusions from the MIT grant.** The MIT Licence does not grant rights to the OneDirect Open Source Kit, OneDirect Open Data, private product source, operator or public-authority data, mapping services, or third-party dependencies unless their own licence expressly says so. Those materials must be obtained under their respective licences and notices. The complete official MIT text appears in Appendix A.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="en-4"></a>

### 4. Existing OneDirect Software and Open Data Repositories

**4.1 Apache License 2.0 in the separate public repositories.** The separate public OneDirect-Open-Source software repository and the separate public OneDirect-Open-Data repository each contain an Apache License 2.0 file with SPDX identifier `Apache-2.0` and the copyright notice "Copyright 2026 OneDirect contributors" for the material that the respective repository is entitled to publish under that licence. The full Apache License 2.0 text is reproduced in Appendix B. The presence of this Legal and Help Center repository does not relicense those repositories, revoke their licence, or change their copyright ownership. Upstream Official Transit Data remains with its respective owners and is not made Apache-2.0 merely because it is normalised or compiled in OneDirect-Open-Data.

**4.2 What Apache-2.0 covers.** Apache License 2.0 grants a broad copyright licence and a patent licence for contributions, subject to its terms. It permits reproduction, modification, distribution, and commercial use, but it requires distributors to provide a copy of the licence, retain applicable copyright, patent, trademark, and attribution notices, cause modified files to carry prominent change notices, and include any required NOTICE content. The patent termination provision also matters: a party that institutes patent litigation alleging that the work or a contribution infringes a patent may lose the patent licence for the affected work as stated in the licence.

**4.3 What it does not cover.** Apache-2.0 does not grant a trademark licence, does not make third-party data or map tiles Apache-licensed, and does not override privacy, security, road-safety, or consumer law. The "Copyright 2026 OneDirect contributors" notice does not mean that OneDirect owns DSAT timetables, TCM or Transmac notices, LRT station names, or Mapbox services. A redistributed fork must keep the licence and notices, mark modifications, and avoid presenting itself as an official OneDirect release.

**4.4 Data manifests and release integrity.** An open-data release should include a manifest or README describing the dataset, schema, version, coverage, coordinate reference system, checksums, source notes, known limitations, and correction history. A downstream consumer should verify the checksum and read the release README before relying on a record. A checksum confirms file integrity; it does not by itself prove that an upstream timetable is current or that the record is legally authoritative.

**4.5 Corrections and upstream ownership.** OneDirect may normalise identifiers, reconcile stop and station coordinates, calculate route geometry, build indexes, and publish a corrected compilation. Those transformations do not transfer ownership of the upstream publication. If an upstream owner identifies an error, stale record, or restricted data, OneDirect should assess the notice in good faith and correct, replace, or remove the affected record. A correction request should be directed to [legal@onedirect.com](mailto:legal@onedirect.com) with the repository, file, release, and requested change.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="en-5"></a>

### 5. Third-Party Application, Interface, and Build Components

**5.1 A licence inventory, not a claim of ownership.** OneDirect uses or has been verified against the open-source components listed below. The table records the versions observed in the project snapshot reviewed on 15 December 2026 and identifies the licence family reported for the component. Versions and transitive dependencies may change between lockfiles. The lockfile and the package's own `LICENSE` or `LICENSE.txt` are authoritative for a particular build.

| Component | Observed version(s) | Licence reported | Functional role and distribution note |
|---|---:|---|---|
| React / React DOM | 18.3.1 | MIT | User-interface runtime in optional application modules; retain copyright and licence notice |
| lucide-react | 0.468.0 / 1.61.0 | ISC | Icon components in the reviewed Open Source Kit and PWA package; retain ISC notice |
| TypeScript | 7.0.2 | Apache-2.0 | Type system and compiler used during build; Apache obligations apply to distributed copies |
| Vite | 8.3.5 / 8.3.8 | MIT | Development and production build tooling |
| @vitejs/plugin-react | 6.3.0 | MIT | Vite React integration |
| tsx | 4.23.15 | MIT | TypeScript execution tooling |
| Fastify and first-party Fastify plugins | 5.12.8; plugin versions in PWA lockfile | MIT | Optional API runtime and HTTP middleware |
| Zod | 4.6.7 | MIT | Runtime schema validation |
| Tailwind CSS | 3.4.19 | MIT | CSS utility framework in the reviewed PWA package |
| @vis.gl/react-mapbox | 8.1.3 | MIT | Optional React map wrapper |
| mapbox-gl | 3.33.0 | Licence stated in the package's `LICENSE.txt` | Optional map renderer; package licence and Mapbox service terms must both be followed |
| dotenv | 18.0.10 | BSD-2-Clause | Configuration loading in optional server tooling |
| playwright-core | 1.65.0 | Apache-2.0 | Browser automation and verification tooling |
| @babel/parser / @babel/types | 7.29.9 / 7.29.8 | MIT | Parsing and transform tooling |
| esbuild | 0.28.2 | MIT | Bundling and transform engine |
| lightningcss | 1.33.0 | MPL-2.0 | CSS processing; MPL file-level obligations apply |
| postcss | 8.5.33 | MIT | CSS processing |
| rolldown | 1.2.19 | MIT | Bundling tooling |
| source-map-js | 1.2.4 | BSD-3-Clause | Source-map support |
| tinyglobby | 0.2.17 | MIT | File matching tooling |

**5.2 How the components are used.** React and React DOM support optional front-end interfaces; lucide-react supplies icon components; TypeScript, Vite, tsx, Babel, esbuild, Rolldown, PostCSS, and Lightning CSS support compilation and packaging; Fastify and Zod support an optional API layer; Playwright supports verification; and map-related packages support an optional display layer. A component listed as build tooling is not necessarily shipped to an end user, but the repository and any redistributed source or binary must still preserve the notices required by its licence.

**5.3 Build-time versus runtime distribution.** A licence audit should distinguish a development-only dependency from code embedded in a browser bundle, an app binary, a server image, or a source archive. For example, a compiler may be used only during a build while a small runtime library is shipped in the bundle. A redistributor should inspect the final package and include notices for the components that are actually redistributed. A lockfile is the starting point, not a substitute for inspecting a release artefact.

**5.4 No endorsement or warranty from component authors.** Each third-party component is provided by its author under its own licence and disclaimer. Listing a component does not imply that its author endorses OneDirect, and OneDirect does not warrant the component beyond what its own licence and applicable law allow. A security issue or defect in a third-party component should be reported to the relevant upstream maintainer as well as to OneDirect if it affects the Service.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="en-6"></a>

### 6. Transitive Dependencies, Platform Binaries, and Map Libraries

**6.1 Transitive packages in the lockfiles.** The reviewed project includes additional transitive packages recorded in the relevant `package-lock.json`. These include, among others, `csstype` 3.2.4 (MIT), `fdir` 6.5.0 (MIT), `scheduler` 0.23.2 (MIT), `undici-types` 7.24.6 (MIT), `detect-libc` 2.1.2 (Apache-2.0), `nanoid` 3.3.20 (MIT), `picocolors` 1.1.1 (ISC), `picomatch` 4.0.7 (MIT), `source-map-js` 1.2.4 (BSD-3-Clause), and platform-specific optional binaries used by the build or CSS pipeline. The versions recorded in the lockfile at build time are the authoritative versions for that build; a licence name in a summary table does not replace the package's actual licence text.

**6.2 MPL-2.0 and file-level obligations.** Where `lightningcss` or another MPL-2.0 component is distributed, the distributor must comply with MPL-2.0's notice and source-availability rules for MPL-covered files. MPL-2.0 is not a blanket rule that all code in a repository becomes MPL; its obligations attach to the covered files and modifications as the licence specifies. A redistributor should identify which files are MPL-covered, retain notices, and make the corresponding source available where required.

**6.3 BSD, ISC, and Apache notices.** BSD-2-Clause, BSD-3-Clause, ISC, 0BSD, MIT, and Apache-2.0 have different attribution and notice terms. A product that bundles `source-map-js`, `dotenv`, React, TypeScript, or another component should preserve the applicable copyright and disclaimer text and, for Apache-2.0, any required NOTICE or modified-file statement. A generic "open source" credit that omits the required text may not satisfy the licence.

**6.4 Mapbox GL and Mapbox services.** The `mapbox-gl` package states its own licence in its package `LICENSE.txt`; the exact terms of that file control the renderer. Separately, Mapbox tiles, styles, geocoding, walking directions, tokens, and account services are governed by Mapbox's service terms and privacy notice. A permissive or custom licence over a renderer does not grant unlimited access to Mapbox tiles or APIs, does not provide a token, and does not override attribution, usage, caching, or storage limits. OneDirect should keep server-side tokens off client devices, restrict public tokens where supported, and avoid claiming that Mapbox approves the project.

**6.5 OpenStreetMap data and tile services.** OpenStreetMap geographic data is commonly subject to the Open Database License and attribution requirements, while individual tile servers, rendering styles, and geocoding services may have separate usage policies. OneDirect should display the attribution required by the applicable layer and must not claim ownership of OSM data, a provider's tiles, or a third-party rendering style. A redistributor should verify the exact source and attribution of every map layer it enables.

**6.6 Platform-specific binaries.** Optional packages such as platform-specific `esbuild`, `lightningcss`, `@rolldown`, or other binary dependencies may be installed only on a particular operating system or architecture. Their presence in a lockfile does not mean that all binaries are distributed in every release. A source audit and release audit should check what is actually bundled, shipped, or served.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="en-7"></a>

### 7. License Compatibility, Notices, SPDX, and Source Availability

**7.1 Component-by-component obligations.** OneDirect uses several licence families, and each family should be handled separately:

(a) **MIT, ISC, BSD, and 0BSD.** These permissive licences generally require retention of copyright, permission, and disclaimer notices. They may permit commercial use and modification, but the exact clauses must be reproduced in the relevant distributed material.

(b) **Apache-2.0.** Apache-2.0 requires a copy of the licence, retention of notices, modified-file statements, and NOTICE handling. It also contains patent-termination and patent-grant terms. The Apache text in Appendix B should be retained with a redistribution of Apache-licensed OneDirect code.

(c) **MPL-2.0.** MPL-2.0 applies at the file level, preserves the licence for covered files, and requires source availability and notices for covered files. It does not automatically convert unrelated files in a combined work.

(d) **Map renderer and service terms.** A package `LICENSE.txt` and a provider's service terms may impose separate conditions on map rendering, tile access, geocoding, caching, and attribution.

**7.2 NOTICE files and attribution locations.** A repository may include a `NOTICE`, `THIRD_PARTY_NOTICES.md`, `LICENSES_AND_OPEN_DATA`, or similar file. A distributor should preserve the relevant content in a location a recipient can reasonably find—such as a `NOTICE` file, an About or Licences screen, the source archive, or documentation distributed with the work. The exact placement may follow the controlling licence; the important point is that the recipient can read the notice without reverse engineering the package.

**7.3 SPDX and file headers.** An SPDX identifier is a useful summary, not a replacement for the licence text when the licence requires the text to accompany the work. A file header may state a different licence from the repository root. A maintainer should not add an SPDX identifier that conflicts with a component's actual licence, and a redistributor should not remove an SPDX header merely because the repository's summary page names a different licence.

**7.4 Source availability and release artefacts.** If a release includes MPL-covered files or another component requiring source availability, the release should identify the corresponding source version, tag, or archive and make it available in a practical form. A source map, minified bundle, or generated file should not be used to conceal the required notice or source obligation. Where a component does not require source disclosure, the project should still preserve the applicable attribution and license text.

**7.5 Auditing a new dependency.** Before adding a dependency, a maintainer should check its direct licence, transitive dependencies, platform binaries, patent or attribution clauses, security posture, maintenance status, and whether the component is compatible with the intended distribution. After a dependency upgrade, the maintainer should refresh the lockfile, confirm the licence has not changed unexpectedly, update notices if needed, and record the changed version in the release notes.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="en-8"></a>

### 8. DSAT and Public Bus Data Attribution

**8.1 DSAT public information.** OneDirect may integrate, normalise, correct, or derive information from public bus service information published or made available by the Transport Bureau (Direcção dos Serviços para os Assuntos de Tráfego, DSAT). The information may include route numbers, route names, directions, stop names, stop codes, platform identifiers, stop sequences, service hours, timetable or interval patterns, and route geometry. References to the public-information principles associated with the Public Bus Service Concession Contracts describe the public-service origin and disclosure context of such information; they do not make OneDirect an official publisher, licensee, or agent of DSAT.

**8.2 Bus operators.** Bus route and operational information may concern services operated by Sociedade de Transportes Colectivos de Macau, S.A. (TCM), Transmac — Transportes Urbanos de Macau, S.A.R.L., or another relevant operator. Operator names, logos, route brands, service marks, and operational data belong to their respective owners. OneDirect may use a name to identify a route or attribute a source, but it must not use an operator's mark in a way that suggests sponsorship, certification, or an official endorsement.

**8.3 OneDirect transformations.** OneDirect may create a machine-readable record by selecting fields, normalising identifiers, harmonising stop names, reconciling platform IDs, checking relationships between routes and stops, calculating a route geometry, indexing records by route or station, and annotating a timestamp or version. Those transformations may attract copyright, database, or compilation rights that the contributors are entitled to license under the relevant OneDirect repository licence. They do not transfer ownership of the upstream DSAT publication, an operator timetable, a concession document, or a third-party mark.

**8.4 No official status or guaranteed completeness.** OneDirect is an independent transit-information integrator, not DSAT and not a bus operator. It does not guarantee that a route list is complete, that a stop name is current, that a timetable covers every holiday or special service, or that a platform is accessible. If a discrepancy appears between OneDirect and an official notice, the official notice and the physical stop display prevail. A user should report a correction with the route, direction, stop, date, and public source, while omitting personal data.

**8.5 ETA, diversions, and severe weather.** Real-time or estimated bus arrival information, route diversions, temporary stops, platform changes, typhoon arrangements, rainstorm measures, and special traffic controls can be delayed or changed without notice. OneDirect may show a cached, estimated, stale, or unavailable result. A displayed ETA is not an official promise, and a pre-downloaded route is not evidence that a service is operating during a severe-weather event. Users should consult DSAT, the relevant operator, official announcements, on-site signs, and staff instructions.

**8.6 No relicense of upstream rights.** The Open Source Licence and Open Data notices do not purport to license DSAT or operator material beyond the rights available to OneDirect. If a source's terms prohibit reproduction, require a specific attribution, limit commercial use, or require removal after a notice, OneDirect should respect those terms. A third party that wants to republish or commercialise the upstream information must verify the upstream source's terms as well as the OneDirect release licence.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="en-9"></a>

### 9. Macau LRT, Map Services, and Geospatial Attribution

**9.1 Macau LRT information.** Light Rapid Transit line names, station names, station sequences, route geometry, timetable fields, service status, and public announcements may concern the Macau LRT network and the relevant company or operator, including Sociedade do Metro Ligeiro de Macau, S.A. and references commonly presented under the MTR name. OneDirect is not the LRT Operator and does not issue official LRT notices. A LRT timetable or station record in OneDirect is an independent compilation and remains subject to factual accuracy, source attribution, and the official operator's announcements.

**9.2 Mapbox rendering and services.** If a deployment enables Mapbox GL, Mapbox styles, Mapbox tiles, Mapbox geocoding, or Mapbox walking directions, the relevant Mapbox account, token, service, attribution, caching, privacy, and usage terms apply in addition to the renderer's package licence. Mapbox tiles and geospatial content must not be redistributed except as those terms permit. OneDirect should not imply that Mapbox sponsors or endorses the project. The map provider may receive technical request information such as an IP address, tile coordinates, request time, and User-Agent; the Privacy Policy explains the limited purpose and retention approach for that information.

**9.3 OpenStreetMap and open geospatial data.** If a deployment uses OpenStreetMap data, OSM tiles, or another open geospatial service, the applicable Open Database License, attribution guidelines, tile-service policy, and rendering-style licence should be reviewed and displayed. The OSM community is not the operator of OneDirect and does not endorse it. A route geometry or stop coordinate compiled by OneDirect does not make OpenStreetMap data OneDirect-owned or remove the upstream attribution obligation.

**9.4 No redistribution outside provider terms.** A public map screenshot or map tile is not automatically a reusable asset. A downstream distributor should check whether the provider permits screenshots, caching, offline tiles, derivative tiles, geocoding result storage, or commercial use. OneDirect's own open-source licence does not broaden a provider's permission. Where a provider requires a deletion or attribution change, OneDirect should update the affected layer, release, or notice.

**9.5 Rights notices for map and transit material.** If an owner believes that a OneDirect page or repository uses a map, tile, timetable, name, or mark without adequate attribution or authorisation, the owner may send a notice to [legal@onedirect.com](mailto:legal@onedirect.com) identifying the repository, release, page, work, and requested correction. The project should review the notice in good faith and may correct attribution, replace the source, disable the layer, or remove the material.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="en-10"></a>

### 10. Intellectual Property under Macau Law

**10.1 Decree-Law No. 43/99/M and copyright.** The Copyright and Related Rights Regime (Decree-Law No. 43/99/M) protects original literary and artistic works, software, compilations, and qualifying databases, together with related rights and moral rights as provided by that regime. OneDirect's original source code, algorithmic logic, interface writing, diagrams, legal texts, documentation, and original data compilations may attract protection where they meet the applicable originality or compilation standard. A licence may grant economic rights, but it does not automatically waive attribution, integrity, or other moral rights that the law reserves to authors.

**10.2 Decree-Law No. 97/99/M and industrial property.** The Industrial Property Legal Regime (Decree-Law No. 97/99/M), together with trademark, trade-name, unfair-competition, and related rules, protects registered and unregistered distinctive signs, logos, names, and other industrial-property interests to the extent provided by law. OneDirect's own name, visual identity, and product identifiers are reserved to their lawful owners. Third-party names and marks remain with their owners. A copyright licence over code does not grant a trademark licence.

**10.3 Software, interfaces, and compilations.** Open-source software may be protected as a literary work, and a database, selection, arrangement, or transformation may attract protection where the legal threshold is met. A contributor should not describe an upstream dataset as "owned by OneDirect" merely because OneDirect normalised or indexed it. A redistributor should not remove authorship or source notices, claim sole authorship of a copied implementation, or present a derived compilation as an unrelated original work without accurate attribution.

**10.4 Third-party names and descriptive use.** OneDirect may refer descriptively to DSAT, TCM, Transmac, the Macao LRT company, MTR, Mapbox, OpenStreetMap, GitHub, Apple, Google, Android, React, Vite, TypeScript, or other providers to identify data sources, compatibility, security, or licence obligations. Such references should be accurate, non-deceptive, and limited to the purpose of identification. They must not suggest that a provider has approved the project's code, data, privacy practices, or legal status.

**10.5 Licence notices and authorship.** Removing a copyright notice, licence text, SPDX identifier, source header, or NOTICE can breach a licence even if the underlying code is publicly visible. A redistributor should keep attribution accurate, mark modifications where required, and avoid adding a new copyright claim that obscures the original authorship. Where a contributor has assigned or licensed rights, the written terms of that arrangement control the contributor's rights, subject to applicable law.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="en-11"></a>

### 11. Trademarks, Branding, Nominative Use, and Rights Complaints

**11.1 Marks belonging to third parties.** Names, logos, colours, route brands, station marks, and product names associated with DSAT, TCM, Transmac, MTR, the Macao LRT company, Mapbox, OpenStreetMap, GitHub, Apple, Google, Android, React, Vite, TypeScript, and other providers belong to their respective owners. OneDirect does not grant a licence to use those marks beyond what the owner permits or mandatory law allows. The display of a third-party name in a source note, compatibility statement, route label, or licence list is not a claim of ownership.

**11.2 OneDirect marks and attribution.** The OneDirect name, logo, visual identity, and distinctive interface elements are reserved to the project's contributors and lawful rightsholders. A person who redistributes the MIT-licensed site or an Apache-2.0 package may accurately state the origin of the material, but must not use OneDirect branding as the name of an unrelated product, claim official affiliation, or alter the logo to suggest endorsement. The MIT and Apache licences do not grant trademark permission.

**11.3 How to submit a rights complaint.** A copyright, trademark, database, attribution, or map-layer complaint should be sent to [legal@onedirect.com](mailto:legal@onedirect.com). A useful notice includes: the complainant's name and contact details; identification of the protected work, mark, or dataset; the exact repository, page, release, or file location; the right claimed; the factual and legal basis for the complaint; a statement of good-faith belief; and a statement that the information is accurate and the complainant is authorised to act. Do not send an identity-card image, password, or unrelated personal data in a first notice.

**11.4 Review and response.** OneDirect should acknowledge a sufficiently specific notice, review the affected material, request clarification where needed, and take proportionate action. Possible action includes correcting attribution, adding a source notice, replacing a mark, disabling a map layer, removing a file from a current release, or explaining why the material is believed to be licensed or permitted. OneDirect may not be able to control copies already downloaded, forked, indexed, or archived by third parties, but it can document the corrective action in the repository.

**11.5 Before public disclosure.** A rights dispute should be handled through the private contact unless the matter is already public and cannot be discussed without revealing personal or confidential information. A public GitHub Issue is not the place to post identity documents, private contracts, personal contact details, or unredacted licensing evidence. The project may keep a confidential record of the notice for response and legal defence.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="en-12"></a>

### 12. Redistribution, Modification, Commercial Use, and Compliance

**12.1 Redistributing the Legal and Help Center.** A redistributor of the site as a whole or a substantial portion should include the MIT Licence, retain the copyright and permission notice, preserve the warranty disclaimer, and identify material modifications. If the redistributed site changes the legal document's text or removes a jurisdiction-specific notice, the redistributor must assess its own legal obligations and should not imply that OneDirect approved the modified wording.

**12.2 Redistributing Apache-2.0 software or data.** A distributor of an Apache-2.0 OneDirect release should provide a copy of Apache License 2.0, retain copyright, patent, trademark, attribution, and NOTICE statements, mark modified files, and preserve any patent or contribution terms required by the licence. A distributor should not describe a modified build as an official OneDirect release without permission. The licence permits commercial use, but the distributor remains responsible for trademarks, privacy, security, transit-data terms, and consumer law.

**12.3 MPL-2.0 and other component obligations.** A distributor that includes MPL-2.0 files should identify the covered files, retain notices, and make the corresponding source available as MPL-2.0 requires. A distributor that includes BSD, ISC, 0BSD, Apache-2.0, or MIT components should reproduce the applicable licence and disclaimer text. A distributor should not rely solely on a lockfile; it should inspect the actual release artefact and third-party notice file.

**12.4 Commercial products and forks.** Commercial use of MIT or Apache-2.0 code is permitted subject to the licence. Commercial use does not grant permission to use a third-party trademark, map tile, transit dataset, or personal information. A commercial fork should make clear that it is independent, provide its own contact and support, preserve attribution, and comply with the data-protection, cybersecurity, and road-safety obligations applicable to its market. A commercial product must not imply that DSAT, TCM, Transmac, the Macao LRT company, MTR, Mapbox, or OneDirect endorses it.

**12.5 Republishing transit data.** Before republishing a OneDirect Open Data release, a downstream user should verify the release licence, manifest, checksum, source notes, and any separate upstream terms. The user should not add personal data, operator credentials, non-public real-time feeds, map tiles, or restricted content to an open-data repository. If commercial use is planned, the user should review whether the upstream public-sector or operator source permits commercial reuse and whether a separate attribution or licence is needed.

**12.6 Release checklist.** A responsible release should include the relevant licence files, a version and date, a manifest, copyright and third-party notices, checksums, an SBOM or dependency summary where available, a correction history, and an accurate description of the data coverage. It should remove secrets, internal endpoints, real customer data, private screenshots, and non-public transit payloads. It should also record any known limitation that could affect a downstream user's decision.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="en-13"></a>

### 13. Data Protection, Cybersecurity, and Road-Safety Boundaries

**13.1 Law No. 8/2005 and open data.** The Personal Data Protection Act (Law No. 8/2005, *Lei da Protecção de Dados Pessoais*) applies when information relates to an identified or identifiable natural person. Transit route, stop, station, timetable, and geometry records should not contain names, telephone numbers, identity-document numbers, addresses, personal travel histories, or account data. A contributor who receives a correction, screenshot, or report should remove personal information before adding it to a public dataset or issue. A public Issue must not contain personal data merely because the project is open source.

**13.2 Law No. 13/2019 and integrity.** The Cybersecurity Law (Law No. 13/2019, *Lei da Cibersegurança*) promotes resilient and secure systems for entities within its scope. Without claiming that OneDirect is a designated critical-infrastructure operator, the project applies protective practices consistent with that objective: TLS on supported network paths, bounded request handling, rate limits, schema validation, checksum verification, atomic catalogue updates, least-privilege access, secret separation, and prompt incident response. These safeguards protect the integrity of open data as well as the privacy of limited network metadata.

**13.3 Law No. 3/2007 and road safety.** The Road Traffic Law (Law No. 3/2007, *Lei do Trânsito Rodoviário*) and related traffic rules apply whenever a Device is used in a vehicle, on a road, or near a crossing. An open-source licence does not authorise a user to operate a Device while driving, cycle while reading a route, cross a road against a signal, or follow a walking instruction that conflicts with a police direction or physical barrier. A redistributed navigation product should preserve the warning that OneDirect is an information aid, not a safety-critical system.

**13.4 Transit ETA and severe weather.** A bus or LRT arrival estimate, a diversion, a temporary stop, a platform change, or a typhoon-related suspension may be delayed, estimated, or wrong. OneDirect's open data and software licences do not turn an ETA into an official operator promise. A downstream product should display the uncertainty and direct users to DSAT, the operator, official announcements, and on-site notices during severe weather or special traffic measures.

**13.5 Security does not end with a licence.** A licence grants permission to use or redistribute material; it does not certify that a dependency is vulnerability-free, that a map token is safe to expose, that a dataset is accurate, or that a deployment is legally compliant. A distributor should monitor security advisories, revoke exposed credentials, verify release artefacts, and avoid placing personal data or internal access tokens in an open repository.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="en-14"></a>

### 14. Warranty, Liability, Enforcement, and Corrections

**14.1 Licences provide limited warranties.** The MIT License and Apache License 2.0 are provided on an "as is" basis and include their own warranty disclaimers. Third-party components are supplied under their respective licences. Nothing in this notice increases a warranty, promises uninterrupted availability, guarantees the accuracy of transit data, or makes OneDirect responsible for a third party's independent acts.

**14.2 No warranty of title or upstream authority.** OneDirect believes that its original code and transformations are made available under the stated licences, but it does not warrant that every upstream dataset, map tile, operator name, or third-party component is available for every purpose in every jurisdiction. A downstream user must assess the source, licence, and legal conditions of its own use. The absence of a copyright notice on an upstream page is not proof that the page is free to reuse.

**14.3 Limitation of liability.** To the maximum extent permitted by applicable law, OneDirect contributors are not liable for indirect, incidental, special, consequential, exemplary, or punitive loss arising from the use, modification, or redistribution of the materials, including lost data, missed transport, business interruption, or third-party claims. Nothing in this Section excludes liability that cannot lawfully be excluded under mandatory law.

**14.4 Enforcement of licences.** A rights holder may contact OneDirect about an alleged breach of its licence, a missing notice, incorrect attribution, or an unauthorised use. OneDirect may request that the recipient cure the issue, provide the required notice, remove a restricted component, or stop the infringing distribution. The project may also correct or replace material in its own repository as a precaution. A cure request is not an admission of liability and does not waive the rights holder's remedies.

**14.5 Corrections and version control.** A correction to attribution, a replacement of a dependency, a licence clarification, or a removal of restricted material should be recorded in the repository history, release notes, or changelog. The record should identify the affected file or release and the action taken, while avoiding unnecessary personal data. Old releases may remain available in third-party forks or archives; OneDirect should not promise that a deletion from a current repository erases every external copy.

**14.6 Security and confidentiality reports.** A license complaint is different from a security report. If a report contains a credential, private endpoint, or exploitable detail, send it privately to [security@onedirect.com](mailto:security@onedirect.com). If a report concerns accidental disclosure of personal data or another privacy issue, send it privately to [privacy@onedirect.com](mailto:privacy@onedirect.com). Do not post either kind of report in a public Issue. OneDirect may request clarification and take protective action while preserving the confidentiality of the report.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="en-15"></a>

### 15. General Provisions, Governing Law, Jurisdiction, and Language

**15.1 Relationship to other OneDirect documents.** This notice, the Terms of Service, the Privacy Policy, and any separate licence or notice incorporated by reference describe the project's licensing and attribution position. Where a specific component or repository has its own controlling licence, that licence governs that component or repository. This notice does not expand, reduce, or replace a right granted by the MIT License, Apache License 2.0, MPL-2.0, or another controlling licence.

**15.2 Severability, no waiver, and third-party rights.** If a provision of this notice is found invalid, illegal, or unenforceable, it should be read down or severed only to the minimum extent necessary, and the remaining provisions and controlling licence texts remain effective. A failure to enforce a provision is not a waiver. This notice does not create rights for third parties beyond those required by law, and it does not reduce a mandatory right, author's moral right, data-subject right, consumer right, or public-authority power.

**15.3 Updates and versioning.** OneDirect may update this notice to reflect a new repository, dependency, licence, data source, intellectual-property right, security requirement, or legal development. The revised page will show a new Effective Date, Last Updated date, and version number. Specific licence files and release manifests continue to govern the materials distributed with them. An update to this explanatory page does not retroactively change the licence of a previously released component.

**15.4 Contact.** Questions about licensing, attribution, public transit data, a third-party component, redistribution, or a rights complaint should be sent to [legal@onedirect.com](mailto:legal@onedirect.com). Include the repository, release, file, or page; the relevant licence or right; and the action requested. Do not include identity-card images, passwords, access tokens, or unnecessary personal data.

**15.5 Governing law and jurisdiction.** Subject to mandatory law and the controlling terms of an open-source licence, this notice is governed by the laws of the Macau Special Administrative Region, and disputes concerning it are subject to the exclusive jurisdiction of the courts of the Macau Special Administrative Region. The official transport announcements, operator notices, and on-site safety instructions of the competent authorities and operators control real-world travel and safety independently of this notice.

**15.6 Governing language and canonical licence texts.** The English (`.en.md`) and Portuguese (`.pt.md`) versions of this notice are the authoritative legal versions. The Traditional Chinese (`.zh.md`) version is provided for reference and convenience only. In the event of any ambiguity, conflict, or inconsistency between the Traditional Chinese version and the English or Portuguese version, the English and Portuguese versions shall prevail. If a discrepancy remains between the English and Portuguese versions, the Portuguese version shall prevail in Macau, except where mandatory law or the controlling open-source licence provides otherwise. The English MIT License and Apache License 2.0 texts in Appendices A and B control their respective licences and are not modified by translation. The English and Portuguese versions shall prevail over any other translation.

<p class="back-to-top"><a href="#top">Back to top</a></p>

---

<h2 id="appendix-a">Appendix A — MIT License</h2>

The following is the complete canonical English text of the MIT License applicable to the original Legal and Help Center materials described in this notice.

```text
MIT License

Copyright (c) 2026 OneDirect contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

<p class="back-to-top"><a href="#top">Back to top</a></p>

<h2 id="appendix-b">Appendix B — Apache License 2.0</h2>

The following text is reproduced from the Apache License 2.0 terms identified in the separate OneDirect Open Source Kit and Open Data publications reviewed for this notice. The header line below reflects the Open Source publication; the Open Data publication uses the same Apache License 2.0 terms under its own publication title. This appendix does not relicense this Legal and Help Center repository, but records the terms used by those separate publications.

```text
OneDirect Open Source
Copyright 2026 OneDirect contributors
SPDX-License-Identifier: Apache-2.0

                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "{}"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright {yyyy} {name of copyright owner}

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
```

<p class="back-to-top"><a href="#top">Back to top</a></p>

</div>
