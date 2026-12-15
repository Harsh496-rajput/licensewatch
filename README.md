# LicenseWatch

Inspect npm dependency inventories and surface publicly disclosed advisories and declared license metadata.

## Overview and existing setup

TypeScript dependency inventory and audit tool for npm lockfiles v2/v3. Queries OSV for known advisories and npm registry for declared license metadata. Amber/graphite CSS 3D network, persistent light/dark mode, JSON export.

## Run
`npm install`, `npm run dev`, `npm test`, `npm run build`. Import into Vercel as Vite. No credentials required.

## Scope
Maximum 300 unique registry package versions per scan. Private package names and versions must not be submitted; requests go to public services. API outages, CORS or rate limits may cause unavailable results, explicitly distinguished from no advisories. License metadata is not a legal compliance determination. No GitHub repository import or non-npm ecosystems in this version.

## Technology stack

TypeScript, Vite, OSV API and npm registry.

## System architecture

```mermaid
flowchart TD
    N0["Upload npm lockfile v2 or v3"] --> N1
    N1["Extract package name and version"] --> N2
    N2["Query OSV and npm registry"] --> N3
    N3["Show advisory and license results"] --> N4
    N4["JSON export"]
```

## Application workflow

```mermaid
flowchart LR
    N0["Choose public npm lockfile"] --> N1
    N1["Extract unique package versions"] --> N2
    N2["Request vulnerability and license metadata"] --> N3
    N3["Distinguish missing and unavailable results"] --> N4
    N4["Review and export JSON"]
```

## How to use

1. Choose public npm lockfile.
2. Extract unique package versions.
3. Request vulnerability and license metadata.
4. Distinguish missing and unavailable results.
5. Review and export JSON.

## Project structure

```text
licensewatch/
├── README.md
├── index.html
├── package.json
├── src
├── tests
├── tsconfig.json
└── vercel.json
```

## Suggested verification checklist

- [ ] Use a small public package-lock file.
- [ ] Confirm package versions and metadata.
- [ ] Simulate unavailable API and inspect status.
- [ ] Run npm test and npm run build.

This is a reproducible checklist for local verification; the documentation update does not claim that these tests were executed.

## Repository and portfolio

[Source code](https://github.com/Harsh496-rajput/licensewatch) · [Harsh Raj portfolio](https://www.harshrajportfolio.in/)
