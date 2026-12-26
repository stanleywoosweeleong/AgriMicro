# AgriMicro — Agricultural Microbiology Encyclopedia & Virtual Laboratory

A dependency-free, mobile-responsive educational web app for tropical agricultural microbiology, including Malaysian and regional crop examples.

**Live:** https://stanleywoosweeleong.github.io/AgriMicro/

## Phone and tablet navigation

- In 中文 the app is called 探索微生物; in English and Malay it is AgriMicro. The name is set in `localizeShell` in `shell-ui.js`. The manifest, and so the installed icon, says AgriMicro in every language.
- Below 901px one bottom bar is the navigation, after the Symbiosis app: the screen you are on (tap for the list of all screens), previous and next, and a progress strip. The side menu shows from 901px up; there is no menu button in the header.
- Order, groups and the one-line descriptions are in `GROUPS` in `phone-nav.js`. A new entry in `sections` must also be added there; `tests/release.cjs` fails otherwise.
- Opening the list is a browser-history step, so Back closes it. Choosing a screen takes over that step. Back also returns to the place on the page you left.
- Layout check in a real browser: open `tests/phone-nav.html` (all screens, three languages, three text sizes, at the widths in `?widths=`).
- Only the bottom bar, its list and the side menu change the screen. Nothing inside a page may call `go()` or carry `data-page`; `tests/smoke.cjs` fails otherwise. Related information unfolds in place: `foldHTML(kind,args,…)` in `in-place.js`, with its contents written on first opening.
- A microbe's profile opens on top of the page. A name tapped inside it opens the next profile in the same panel with a line back to the one before. Each is a history step, so Back goes back one profile and then closes; the page keeps its place.
- Jump to top sits at the lower right (`#page-top` above the bottom bar, `#detailtop` in a profile) and shows once the reader has scrolled down. The footer and the end of a profile leave its corner free.
- Browser check for both: `tests/in-place.html?folds=352x740` and `?profile=352x740`.
- Tapping a crop in the crop atlas moves the page to that crop. The study filters in Biological control and the choices in Infection & defence move to their results the same way, through `showResult` in `v2.js`. Check them with `tests/tap-visible.html?atlas=360x740` and `?jumps=360x740`; `?survey=360x740` lists taps on any screen whose only change is out of view.

## Version 3.6.5 — Mobile loading and persistent caching

- Database and styles use content fingerprints so unchanged files are reused after releases. Normal app launches use the cached complete app shell; an explicit reload prompt appears for a newer release.
- All 153 organism illustrations and 8 additional viral symptom illustrations are standalone JPEGs, loaded on demand (first two directory images eager; remaining cards lazy). Viewed images are stored in a dedicated version-safe cache; use **Download all images** in the encyclopedia to prepare missing artwork for offline use.
- No embedded base64 image bundles are loaded on ordinary startup; the original assets remain in the repository for backward compatibility and testing. Uncached/offline images show a labeled schematic fallback, or an explicit unavailable state for symptom artwork.
- Browser storage quotas and automatic eviction apply; the cache can be restored using the download control.
- After changing JS/CSS or artwork, run `node tools/update-cache-manifest.cjs` to regenerate the content fingerprints before publishing.

## Version 3.6.4 — Public-release hardening

- Uniform versioned shell resources and coherent cached offline snapshot; restrictive local-content policy.
- Keyboard-accessible imports and mobile navigation, skip link, focus restoration, safe quiz state.
- Preserve unsaved field-note drafts across language changes and imports; stale CSV reads cannot overwrite newer inputs.
- Public About section, feedback link and documented educational limits.
- Existing organism, crop, chemical and biological evidence datasets are unchanged.
- Code validation: run `node tests/smoke.cjs` and `node tests/release.cjs` from the distribution root. The Playwright responsive tests require a separately installed browser; physical-device and independent scientific review remain release gates.

## Version 3.6.3 — Microbiome analysis feedback

- Use sample data now restores the fictional CSV, recalculates diversity and composition, announces successful analysis and scrolls to the results. Analyse table also provides explicit success feedback. Editing the CSV clears old results and feedback.

## Version 3.6.2 — Crop disease coverage audit, batch 2

- 153 microorganism profiles (73 disease-associated profiles), 77 crop-condition records across 18 crops, 166 chemical observations for 116 exact ingredient–pathogen pairs across 33 pathogens, 49 ingredients and 257 reference entries (references may share a publication).
- Twenty-three new conditions for ten crop categories, including seven crop-specific legume diseases (soybean, dry bean, groundnut). Every existing crop category now has detailed condition records. New cabbage clubroot, cassava bacterial blight, maize southern leaf blight and Fusarium ear rot, banana Moko and papaya Phytophthora diseases.
- Ten new profiles, localized descriptions and independent offline JPEG morphology schematics; clubroot is classified as a parasitic protist, not a fungus. New optical schematics illustrate representative biflagellate motile stages, septate conidia and rust spores without claiming diagnostic fidelity. Existing 3D models are educational, not species-specific diagnostic reconstructions.
- Thirteen new chemical observations: Brazilian soybean rust field meta-analysis and decline in effectiveness, groundnut late leaf spot historical field results and comparative limitations, southern maize leaf blight laboratory findings, and Australian historical clubroot guidance. A study may contribute multiple records; guidance is not measured activity.
- Exact crop/disease-context links also expose previously curated biological and chemical evidence for tomato, papaya, dry bean, soybean and potato. New field-priority notes in the atlas and condition explorer highlight soil movement, planting-material health, resistance history and mycotoxin assessment.
- Ear/cob and tuber filters; all new records and interface text localized EN/BM/ZH. Current local labels, pathogen diagnosis and full mobile-device regression remain separate verification tasks.

## Version 3.6.1 — Biological research and non-target effects

- 55 biological observations across 21 pathogens (32 study sources), including 10 new records for rice false smut, rice brown spot, chilli anthracnose and banana postharvest anthracnose. Separate laboratory, harvested fruit, greenhouse and field settings. Several observations can arise from one study; counts are not independent trials.
- 26 non-target observations, up from 18. Strain-specific evidence on fungicide effects on beneficial organisms, including concentration-dependent and conflicting results. No safe mixture, application interval or product approval inferred.
- Both chemical lookup directions show a **Protect beneficial microbes** panel with exact-ingredient non-target records, unknown evidence states and direct links to the beneficial organism assessment. The prior warning for intended beneficial targets remains separate.
- New findings and UI translated to English, Malay and Chinese, with scientific nomenclature preserved. Older research details may remain English.
- Crop Atlas links to the exact biological crop/disease context, with postharvest evidence separate from preharvest disease.

## Version 3.6.0 — Crop disease directory and fungicide evidence, audit batch 1

- 143 organism profiles (63 pathogen / disease-associated profiles), 54 condition records across 18 crops, 153 chemical observations covering 107 exact ingredient–pathogen pairs across 29 pathogen profiles, 49 ingredients and 221 reference entries.
- 21 new organism profiles with independently encoded offline JPEG morphology schematics and translated descriptions. Illustrations and 3D models are educational, not diagnostic.
- 21 new crop-condition records, concentrating on durian, rice, rubber, chilli, oil palm, cocoa, pineapple, citrus, banana and mango. Multiple experimentally associated organisms can share one disease record; scientific names remain intact.
- Crop Atlas displays a directory of conditions, sources and evidence gaps; direct buttons retain the exact crop/disease context in the chemical and biological finders. A coverage overview lists every crop.
- 56 additional observations: laboratory / greenhouse / field trials, resistance or limitations, and clearly marked historical extension guidance. Guidance alone is not counted as measured activity or a field-supported rotation. The 2025 durian anthracnose isolate-set results are recorded at isolate-set level, not assigned to an unconfirmed individual species.
- A crop/disease assessment selector and evidence banner distinguish evidence in the selected context from other crops. Cautions are retained across contexts; no ingredient or mixture approval is inferred.
- All 18 renderers and 143 visual models tested in EN/BM/ZH; new scoped links, reverse search, translation, evidence types, image data and legacy behaviors covered by smoke tests. The browser regression script is included for responsive testing.
- No diagnosis, product registration, prescribed application rates, mixture authorization or proven local efficacy is implied. Additional field and beneficial-microbe compatibility evidence remains a priority.

## Version 3.5.13 — FRAC 4 evidence and visible resistance cautions
- Metalaxyl-M (mefenoxam) is a documented biological match for *Phytophthora palmivora*, with both sensitivity and resistance in the 2025 Thai durian isolate survey. Counts follow Table 4.
- Distinguishes papaya field evidence for metalaxyl-M from historical Malaysian durian field evidence for metalaxyl. Both are FRAC 4; cross-resistance prevents treating them as a rotation.
- Adds dimethomorph reduced-sensitivity observation and shows all scoped caution ingredients without expanding a disclosure. Selected-pair observations appear before the rotation panel. No field efficacy is inferred from laboratory findings and Malaysian label approval remains unverified.

## Version 3.5.12 — editorial localization and scientific typography

- Complete Bahasa Melayu and Chinese descriptions and mechanisms for all 122 organism profiles, including localized habitat, morphology, function, crop contexts and condition look-alikes.
- Scientific genus/species names remain intact and italicized; ordinary translated names, virus names, rank qualifiers and functional-group labels remain upright.
- Translated educational controls, quiz content, infection stages, biological input descriptions, and FRAC mode-of-action titles, targets and limitations. Original research citations, standardized active-ingredient identifiers and evidence values are retained.

## Version 3.5.11 — one-tap microscopy colour modes

- Two directly accessible Brightfield and Teaching contrast buttons replace the optical colour-mode dropdown in both Microscope and Compare views.
- A solid green active button, checkmark, and accessible pressed state make the current mode clear in English, Malay and Chinese. Changing colours redraws only the optical canvas, preserving specimen, focus, zoom and 3D orientation.
- Viral illustrations remain excluded from optical colour and focus controls.

## Version 3.5.10 — mobile microscopy comparison

- Side-by-side optical/virion and 3D canvases now remain adjacent at phone, tablet and desktop widths. Both views appear before the controls, using matched canvas aspect ratios.
- Compact 2D, 3D and Compare selectors on smaller screens prevent mid-word wrapping. Mobile controls are native expandable sections with comfortable touch targets; on larger screens they start expanded.
- Mobile comparison supports horizontal 3D rotation and normal vertical scrolling over the model. Use 3D mode for larger free-orbit interaction. Existing specimen selection, keyboard controls, educational disclaimers and data remain intact.

## Version 3.5.9 — consistent morphology thumbnails

- Eight new sage-green, electron-microscopy-inspired virion illustrations use the same 5:2 thumbnail proportions and palette as the other organism cards. These are AI-generated teaching illustrations, not electron micrographs, scale references or species-identifying diagnostic images.
- All eight virus profiles retain the original crop-symptom illustrations in a separate clearly labelled reference section; the virion morphology and symptom images have independent offline fallback assets.
- The other 114 organism thumbnails, localized profiles, research links, saved notes and all non-visual modules remain unchanged.

## Version 3.5.8 — plant virus visual encyclopedia

All eight existing virus cards now show distinct educational artwork of representative host symptoms and virion morphology, rather than minimal symbols. The artwork is AI-generated, not real photographs, microscopy, diagnostic evidence or atomic structures; it is not to scale. Profiles include links to ICTV morphology references and relevant disease guides / reference photographs. The updated JPEGs and fallback bundle are stored locally; the other 114 thumbnails are unchanged. All eight virus descriptions and mechanisms have English, Bahasa Melayu and Chinese text. Single-page pagination controls are hidden, and multi-page controls are horizontal.

## Version 3.5.7 — paginated, individually served card illustrations

Encyclopedia results now show 12 profiles per page, keeping scrolling and image memory use bounded on mobile. Each of the 122 schematics is served as a separate, ordinary JPEG file. Failed network images fall back to the embedded offline JPEG, then a direct drawing. The image counter reports successful browser decode for the current page (not visual proof of rendering), and Retry images alternates between embedded and standalone sources. Filters and search apply to the entire directory, not only the current page. The Durian atlas and crop-condition explorer also include the documented Rhizoctonia foliar blight association (Malaysia, Vietnam and Thailand).

## Version 3.5.6 — individual mobile-safe images

The shared WebP sprite has been replaced by 122 independent JPEG thumbnails in a single offline-cached bundle. Cards use native, eager-loading image elements without a shared background or intersection observer. Each image has an explicit size and description; a failed decode automatically falls back to a live schematic. This addresses reports of missing illustrations on iPhone browsers.

## Version 3.5.5 — reliable encyclopedia illustrations

All 122 profile cards and comparison thumbnails use a pre-rendered WebP atlas of the existing morphology schematics, cached for offline use. No IntersectionObserver is required for known thumbnails. The diagrams are explicitly labelled as schematics, not diagnostic photos; the microscopy and 3D viewers remain interactive. Chinese cards now foreground their Chinese names with scientific names underneath.

## Version 3.5.4 — beneficial-microbe protection

Selecting a Beneficial profile automatically displays a prominent warning and a dedicated non-target compatibility assessment instead of a pathogen treatment or rotation panel. Exact strain/ingredient observations from four research sources distinguish inhibition, conditional results, limited tolerance, and unknown compatibility. No safety or mixing interval is inferred from the FRAC group. Pathogen efficacy evidence remains unchanged.

## Version 3.5.3 — unified Virtual Microscopy

- One shared A–Z specimen selector for 122 organism profiles. Virtual microscopy includes optical illustration, interactive 3D model and side-by-side/stacked comparison modes. Retains zoom, focus, teaching colours, drag and keyboard rotation, tilt, 3D zoom, automatic rotation (honours reduced motion), reset and labels.
- One sidebar and overview entry; existing profile links open the correct specimen and mode. Legacy `#model3d` deep links still open the 3D workspace; new direct URLs include `#microscope/3d` and `#microscope/compare` with optional `?microbe=rhizoctonia`. Virus views retain explicit optical limitations and no optical control sliders.
- Related greenhouse mixture research for azoxystrobin + oxathiapiprolin against durian root rot is shown separately from single-ingredient evidence and does not change efficacy grades or counts.

## Version 3.5.2 — reverse fungicide spectrum explorer

- Two lookup directions: pathogen → active ingredient, or active ingredient → documented pathogens. Exact ingredient names only; no FRAC extrapolation. A–Z ingredient selector includes per-ingredient pathogen counts. Crop/disease and study type filters preserve species-level caution; results distinguish field, plant, laboratory and guidance observations from warning-only records. Individual findings and sources expand in place. Inspect a pathogen/context to open its original rotation/evidence view. Direct link: `?ingredient=Azoxystrobin#fungicides`. Coverage remains the existing curated 91 observations, not an exhaustive global treatment list.

## Version 3.5.1 — clear infection timeline selection

- Current stage pill has a high-contrast green fill, checkmark, and programmatic pressed state. Stage count, slider text and pills stay synchronized during playback, manual selection and scrubbing. Two-column mobile stage layout and keyboard focus are supported.

## Version 3.5 — biological control evidence register

- Eight new microorganism profiles (122 total; 42 pathogen profiles). Biological control now opens an exact-pathogen evidence explorer with 45 observations across 17 pathogens, drawn from 27 linked publications. Study setting and outcome are separate: 13 repeated/multi-site field observations, 9 field observations, 18 plant/tissue observations and 5 laboratory observations; 4 variable and 4 limited/unsuccessful observations are retained.
- Each record identifies the research strain, mixture, isolate set or unreported strain code; crop/disease, study setting, observed result, mechanism or observation, limitations and source. Study grades A–D describe setting, not a numerical efficacy rank or formal risk-of-bias assessment. No theoretical (E) record counts as a pathogen match.
- Search pathogens by name, crop/disease and multilingual aliases; filter the evidence by context, agent, setting and outcome. Two controlled same-study observations include quantitatively labelled comparisons. Different studies are not ranked by their numeric outcomes.
- Two-way chemical/biological navigation; exact crop/disease evidence count comparison (not efficacy), and reverse research links inside beneficial microorganism profiles. Direct study finder links use `?pathogen=ganoderma#biocontrol`.
- Seedling vs mature palm limitations, TR4 biosecurity and experimental phage research are explicitly separated; no registration, product availability, strain-independent efficacy, compatibility, dosage or application schedule is inferred. Findings remain in English, UI and status labels are localised.
- Offline data and existing 3D/infection/FRAC functionality retained. Run `node tests/smoke.cjs` from repository root.

## Version 3.4.1 — searchable pathogen finder

- The fungicide finder defaults to the 41 pathogen profiles, in strict scientific-name A–Z order. The all-organisms scope retains access to the entire 114-profile encyclopedia.
- An exact scientific name selects only that matching profile; live search also supports scientific names, abbreviated genus names, common misspellings, disease names, crops, and existing Malay/Chinese names and disease descriptions. Crop/context filtering uses explicit profile, condition and curated study records; search associations are not efficacy or diagnostic claims.
- Search results display the number of recorded active ingredients (including limitations/resistance), without ranking or implying efficacy. No-match states retain the current assessment until the user chooses a result. The filtered A–Z dropdown includes every match; the compact result list displays up to eight.
- Direct fungicide links: `?pathogen=rhizoctonia#fungicides`. The existing profile link and all rotation, evidence, registration and offline mechanisms are retained.
- Run regression tests with `node tests/smoke.cjs` from the repository root.

## Version 3.3 — documented alternatives and resistance-management comparison

- 46 named ingredients, 22 FRAC groups, 91 observations across 70 exact ingredient–pathogen pairs and 16 pathogens.
- The selected ingredient's mismatch/assessment is followed immediately by crop/disease-specific alternatives; exact activity evidence is grouped by FRAC code, with field evidence distinguished from laboratory or guidance records.
- Resistance and reduced-activity observations remain separate. Two ingredients can be compared; same FRAC codes are flagged, and different codes alone are not treated as an approved rotation.
- New rice sheath blight field observations, durian canker phosphonate evidence, and bacterial disease guidance. Where no supported match exists (e.g. Dickeya solani), the panel directs users to disease-specific prevention and experimental alternatives rather than implying fungicide control.
- Direct organism links use `?microbe=rhizoctonia#encyclopedia`; the encyclopedia also accepts common misspellings of Rhizoctonia. 
- Current Malaysian registrations and labels are not verified; FRAC and DOA SISMARP links support independent review. No application schedule, doses or product combinations are prescribed.

## Version 3.2 — pathogen-specific fungicide evidence

- 43 named active ingredients in 21 FRAC groups; 78 sourced observations covering 62 exact ingredient–pathogen pairs across 14 pathogens. Additional disease-level cautions (including TR4) are provided; unrecorded combinations are explicitly unassessed rather than assumed effective.
- Pathogen-first lookup with a selectable active ingredient, evidence filters, study-level crop/location/year context, citations, and conflicting evidence/resistance flags. No general FRAC efficacy inheritance, numeric invented efficacy ratings, use rates, or local registration claims.
- Field, plant/tissue, laboratory and extension evidence are separate. A group-scoped molecular animation is shown only for pairs with documented positive laboratory or plant activity and an applicable cell-target schema. It illustrates a susceptible cell, never measured efficacy. Mismatches and unknowns are not animated.
- Malaysian registration must be checked for the exact product, crop and disease in the linked DOA SISMARP system. No spray recommendations or mixing instructions. Research entries remain in English for transparency; controls and status labels are localised.
- Register is bundled offline; sources can be opened when connected. Curated educational evidence, not a complete registration database.

## Version 3.1 — readability update

Larger, higher-contrast body copy and form controls; clearer heading weights; readable footnotes, reference text, labels and tables; wider navigation; single-column cards and stacked infection diagrams on small screens. Text is sized in relative units and respects browser zoom. Content, simulations and saved notebook data remain unchanged.

## Version 3.0

- **114 organism and functional-group profiles**: bacteria, fungi, oomycetes, archaea, cyanobacteria, protists and plant viruses. Entries include descriptions, mechanisms, agricultural context, morphology and linked references. These are not 114 verified individual species; some are genera, species complexes or functional groups.
- **18 crop guides and 32 condition records**, searchable by plant part, crop and keywords. Linked research and extension resources are provided, several with real photographs. No symptom score or automated field diagnosis.
- **3D morphology viewer**: rotatable and zoomable perspective-projected teaching geometry for every profile. All geometry is original and schematic; no real microscopy, live culture or measured organism-scale data.
- **Six animated infection pathways and four conceptual biological mechanisms**: competition, antagonistic metabolites, mycoparasitism and induced plant defence. Side-by-side scenes illustrate interactions, not field efficacy, statistically predicted outcomes, or specific product recommendations.
- **16 FRAC mode-of-action groups**: representative active ingredients, cellular targets, conceptual response animations, broad organism-group considerations, resistance and efficacy evidence guidance. The target matching panel is educational and never claims susceptibility for the selected species. Refer to current Malaysian registered pesticide information and approved labels before using an agricultural product.
- Local microbiome abundance data workspace: paste/import CSV, relative composition, sample richness, Shannon diversity, Simpson 1−D, Pielou evenness, Bray–Curtis on relative compositions; export alpha and distance tables. Fictional sample data clearly marked. No upload, cloud storage, inferential statistics or taxonomic classification.
- Field notebook: create, edit, search, filter, categorize follow-up, record observed incidence, export JSON or CSV and import backups. Legacy notes are preserved on the same device. Never interpret observed signs as confirmed disease incidence.
- Existing virtual microscopy, rhizosphere, nutrient cycling, biocontrol, biological-input modules, virtual laboratory and knowledge check remain.
- 40 glossary terms and 98 linked reading resources. Some references are broad reviews rather than species-specific efficacy evidence.
- English, Bahasa Melayu and Simplified Chinese navigation; selected descriptions, crop guides and visual-learning content translated. Newly expanded catalogue narratives, some technical labels and alternative-cause details remain English.

## Run and publish

Open index.html for a file-based preview. For service workers, use a static HTTP server (e.g. python3 -m http.server 8080) or GitHub Pages HTTPS. The stable app-specific manifest ID is retained. The service worker caches the shell and data after a successful online visit. Mobile installation and offline behavior need verification on the intended device.

All local data and notes stay in the browser. Export notebook backups before clearing site data or switching devices. No account, external scripts, analytics, backend or cloud synchronization.

## Scientific and visual scope

All text is original educational synthesis and linked to institutional or scientific references. Some taxa names or disease conventions change over time; a profile is not a taxonomic authority, registered product claim, strain safety determination, diagnostic method or field treatment protocol. Mode-of-action classification is not evidence that an active ingredient is currently registered, safe or effective for a particular pathogen or crop, and it is not a mixing or application recommendation. Conventional fungicides and biological controls can be useful or ineffective depending on the disease, evidence, strain, product, and local conditions. Follow approved labels and consult appropriate crop experts. Microbial microscopy, morphology and animations are simplified conceptual educational illustrations. Actual microscopy, strain-level field trials and device testing remain limitations.

Hero image: AI-generated editorial illustration, not diagnostic evidence. No third-party repository code or datasets imported.
