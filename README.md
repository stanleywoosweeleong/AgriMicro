# AgriMicro — Agricultural Microbiology Laboratory

A dependency-free, mobile-responsive educational web app focused on tropical agricultural microbiology, including Malaysian crop examples.

**Live:** https://stanleywoosweeleong.github.io/AgriMicro/

## Version 2.0

- Encyclopedia: 43 microbial profiles, linked scientific reading, name/crop/function filters, favourites and virtual schematic microscopy.
- Crop atlas: 10 tropical crop guides, observation clues, alternative causes and associated microorganisms.
- Side-by-side comparison of three microbial profiles.
- Rhizosphere, nutrient cycles, biocontrol and biological-input learning modules.
- Laboratory calculators: CFU/mL, Shannon diversity, richness, Simpson 1−D, Pielou evenness and theoretical population growth.
- Searchable 32-term glossary and 15-question knowledge check.
- Local field notebook: create, edit, delete, export JSON or CSV, import JSON backups. Notes and preferences stay on the device. No accounts, analytics, backend or cloud synchronization.
- English, Bahasa Melayu and Simplified Chinese navigation, profile summaries and mechanisms, glossary and major crop-guide narratives. Some detailed profile fields and learning content remain English.

## Run and deploy

Open index.html for a local preview. Use a static HTTP server (e.g. python3 -m http.server 8080) for local service-worker tests. GitHub Pages serves the repository root via HTTPS. The stable app-specific manifest ID is retained across releases. The service worker caches the app shell and data for offline use following a successful online visit. Device-specific installation and offline behavior should be verified on the intended mobile device.

## Scientific scope and privacy

Original educational summaries link to external scientific and institutional references. References include broad reviews and further reading; not every association represents a locally validated field intervention. Species names do not establish safety, efficacy, or approved products. All microscopic imagery and animations are schematic rather than diagnostic specimens; the hero image is illustrative AI-generated imagery. Calculators are educational tools and do not constitute a validated laboratory or field protocol. No third-party code or datasets were incorporated.

Field notes are locally stored in the browser. Export backups before clearing site data or switching devices. Crop-health guides describe observations and alternative causes, not diagnoses or treatments. Consult crop specialists and local regulations for field decisions.
