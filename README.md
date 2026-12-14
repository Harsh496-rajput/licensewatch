# LicenseWatch

TypeScript dependency inventory and audit tool for npm lockfiles v2/v3. Queries OSV for known advisories and npm registry for declared license metadata. Amber/graphite CSS 3D network, persistent light/dark mode, JSON export.

## Run
`npm install`, `npm run dev`, `npm test`, `npm run build`. Import into Vercel as Vite. No credentials required.

## Scope
Maximum 300 unique registry package versions per scan. Private package names and versions must not be submitted; requests go to public services. API outages, CORS or rate limits may cause unavailable results, explicitly distinguished from no advisories. License metadata is not a legal compliance determination. No GitHub repository import or non-npm ecosystems in this version.
