# AgriMicro — Agricultural Microbiology Laboratory

A dependency-free, mobile-responsive educational web app. The app includes a local encyclopedia of 18 microbial profiles, filtering and favourites, an illustrative microscope, root interaction models, nutrient-cycle walkthroughs, conceptual biocontrol animation, CFU and diversity calculators, a theoretical growth curve, biological-input categories, a knowledge check and reading links.

## Run locally
Open `index.html` in a browser for a file-based preview. For PWA features, serve the repository root over HTTPS (or localhost). From this folder, run `python3 -m http.server 8080`, then open http://localhost:8080.

## Deploy later
Upload the repository root to a static host such as GitHub Pages. Relative paths and an app-specific manifest ID are configured, with a service worker to cache the app shell and data after a successful online visit. No external dependencies, accounts or analytics are required. Offline installation and iOS behavior should be verified on target devices before release.

## Content and limitations
English is the main narrative language; Malay and Simplified Chinese are available for navigation, the main hero, selected labels, and microorganism aliases. Full scientific translation is not complete. All microbial drawings and simulations are simplified educational illustrations rather than diagnostic specimens or validated models. The laboratory tools operate on fictional or supplied numeric data only. Some reference links are broad further-reading resources, not species-specific primary evidence. No third-party datasets or repository source code have been imported. Microeco and QIIME 2 are linked as external tools. Product applications and local regulation require independent verification. This is a first prototype, not a final scientific publication.

Hero image: AI-generated illustrative editorial photograph; not diagnostic evidence. 
