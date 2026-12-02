/* =====================================================================
 * Odisha Forest & Biodiversity Explorer — Interactive Dashboard Runtime
 * Preserves authentic 30-district WGS84 polygons, real Hansen 2025 pilot
 * metrics (Anugul & Puri), explicit Pending/null semantics for 28 districts,
 * and clear Synthetic Demo disclosures for the 20-record GBIF fixture.
 * ===================================================================== */
(() => {
  "use strict";

  const DATA_URL = "data/odisha_dashboard_data.json";
  const GEOJSON_URL = "data/odisha_districts_wgs84.geojson";

  const DISTRICT_META = {
    anugul: { zone: "Central Tableland", or: "ଅନୁଗୁଳ", abbr: "ANU", note: "Satkosia Gorge dry-deciduous forests & Brahmani coal-industrial belt" },
    balangir: { zone: "Western Uplands", or: "ବଲାଙ୍ଗୀର", abbr: "BLG", note: "Dry-deciduous Gandhamardan foothills & Mahanadi tributary plains" },
    baleshwar: { zone: "Coastal Plains", or: "ବାଲେଶ୍ୱର", abbr: "BLS", note: "Northern estuarine coast, Kuldiha fringe & Subarnarekha delta" },
    bargarh: { zone: "Western Uplands", or: "ବରଗଡ଼", abbr: "BRG", note: "Debrigarh Wildlife Sanctuary & Hirakud western catchment" },
    bhadrak: { zone: "Coastal Plains", or: "ଭଦ୍ରକ", abbr: "BHD", note: "Dhamra estuary, Baitarani lower plains & coastal mangroves" },
    boudh: { zone: "Central Tableland", or: "ବୌଦ୍ଧ", abbr: "BDH", note: "Mahanadi mid-basin transitional moist-to-dry sal woodlands" },
    cuttack: { zone: "Coastal Plains", or: "କଟକ", abbr: "CTC", note: "Mahanadi delta bifurcation, Athagarh hills & riverine corridors" },
    deogarh: { zone: "Northern Plateau", or: "ଦେବଗଡ଼", abbr: "DGH", note: "Pradhanpat plateau & Brahmani upper hill-sal catchments" },
    dhenkanal: { zone: "Central Tableland", or: "ଢେଙ୍କାନାଳ", abbr: "DHK", note: "Kapilas hills, central lateritic plateau & elephant movement corridor" },
    gajapati: { zone: "Eastern Ghats", or: "ଗଜପତି", abbr: "GJP", note: "Mahendragiri massif & high-relief Eastern Ghats evergreen pockets" },
    ganjam: { zone: "Coastal Plains", or: "ଗଞ୍ଜାମ", abbr: "GNJ", note: "Rushikulya olive ridley rookery, Chilika south & Kerandimal hills" },
    jagatsinghapur: { zone: "Coastal Plains", or: "ଜଗତସିଂହପୁର", abbr: "JGS", note: "Lower Mahanadi deltaic coastline & Devi estuary shelterbelts" },
    jajapur: { zone: "Coastal Plains", or: "ଯାଜପୁର", abbr: "JJP", note: "Baitarani delta, Sukinda ridge & coastal agrarian lowlands" },
    jharsuguda: { zone: "Western Uplands", or: "ଝାରସୁଗୁଡ଼ା", abbr: "JHS", note: "Ib river valley, Hirakud backwaters & dry-deciduous mosaic" },
    kalahandi: { zone: "Eastern Ghats", or: "କଳାହାଣ୍ଡି", abbr: "KLH", note: "Karlapat sanctuary & Niyamgiri western hill-stream catchments" },
    kandhamal: { zone: "Eastern Ghats", or: "କନ୍ଧମାଳ", abbr: "KND", note: "Phulbani upland plateau, Daringbadi frost-valley sal & dense hills" },
    kendrapara: { zone: "Coastal Plains", or: "କେନ୍ଦ୍ରାପଡ଼ା", abbr: "KDP", note: "Bhitarkanika mangrove ecosystem, Brahmani-Baitarani estuarine delta" },
    kendujhar: { zone: "Northern Plateau", or: "କେନ୍ଦୁଝର", abbr: "KDJ", note: "Keonjhar mineral-forest plateau & Baitarani headwater hills" },
    khordha: { zone: "Coastal Plains", or: "ଖୋର୍ଦ୍ଧା", abbr: "KHD", note: "Chandaka-Dampara elephant sanctuary & northern Chilika fringe" },
    koraput: { zone: "Eastern Ghats", or: "କୋରାପୁଟ", abbr: "KRP", note: "Deomali highlands, Kolab catchment & montane grassland-forests" },
    malkangiri: { zone: "Eastern Ghats", or: "ମାଲକାନଗିରି", abbr: "MLK", note: "Sabari-Sileru southern forests & moist-deciduous Border hills" },
    mayurbhanj: { zone: "Northern Plateau", or: "ମୟୂରଭଞ୍ଜ", abbr: "MYB", note: "Similipal Tiger Reserve biosphere massif & Budhabalanga origin" },
    nabarangpur: { zone: "Eastern Ghats", or: "ନବରଙ୍ଗପୁର", abbr: "NBR", note: "Indravati upper plateau & southern Odisha moist sal tract" },
    nayagarh: { zone: "Eastern Ghats", or: "ନୟାଗଡ଼", abbr: "NYG", note: "Baisipalli wildlife corridor adjoining Satkosia & Mahanadi hills" },
    nuapada: { zone: "Western Uplands", or: "ନୂଆପଡ଼ା", abbr: "NPD", note: "Sunabeda plateau wildlife sanctuary & Jonk upper basin" },
    puri: { zone: "Coastal Plains", or: "ପୁରୀ", abbr: "PUR", note: "Balukhand-Konark coastal casuarina belt, Chilika east & Cyclone Fani zone" },
    rayagada: { zone: "Eastern Ghats", or: "ରାୟଗଡ଼ା", abbr: "RYG", note: "Nagavali-Vamsadhara hill valleys & Niyamgiri eastern slopes" },
    sambalpur: { zone: "Central Tableland", or: "ସମ୍ବଲପୁର", abbr: "SBP", note: "Ushakothi (Badrama) sanctuary & Hirakud Mahanadi valley" },
    sonepur: { zone: "Western Uplands", or: "ସୋନପୁର", abbr: "SNP", note: "Mahanadi-Tel confluence floodplains & interspersed dry woodland" },
    sundargarh: { zone: "Northern Plateau", or: "ସୁନ୍ଦରଗଡ଼", abbr: "SNG", note: "Saranda southern sal belt, Bonai hills & Brahmani headwaters" },
  };

  const TAXON_PALETTE = [
    { key: "records_plantae", label: "Plantae", color: "#456B52" },
    { key: "records_aves", label: "Aves", color: "#3B6F7B" },
    { key: "records_mammalia", label: "Mammalia", color: "#C98A4B" },
    { key: "records_reptilia_clades", label: "Reptilia", color: "#B4694A" },
    { key: "records_insecta", label: "Insecta", color: "#6D8C54" },
    { key: "records_amphibia", label: "Amphibia", color: "#5D7F91" },
    { key: "records_fungi", label: "Fungi", color: "#8F6F58" },
    { key: "records_other_animalia", label: "Other Animalia", color: "#7C867F" },
    { key: "records_other_or_unclassified", label: "Unclassified", color: "#B5B2A6" },
  ];

  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const SPECIES_DEF = [
    {
      id: "tiger",
      name: "Royal Bengal Tiger",
      nameOr: "ରୟାଲ ବେଙ୍ଗାଲ ବାଘ",
      sci: "Panthera tigris tigris",
      cls: "EN",
      color: "#A3472C",
      dist: "Similipal · Satkosia corridors",
      zones: ["Northern Plateau", "Central Tableland"],
      note: "Illustrative context: apex predator historically associated with dense sal landscapes (>=30% canopy blocks) across northern and central Odisha. Does not represent live GBIF counts.",
    },
    {
      id: "elephant",
      name: "Asian Elephant",
      nameOr: "ଏସୀୟ ହାତୀ",
      sci: "Elephas maximus",
      cls: "EN",
      color: "#A3472C",
      dist: "Northern Plateau · Central Tableland · Eastern Ghats",
      zones: ["Northern Plateau", "Central Tableland", "Eastern Ghats"],
      note: "Illustrative context: wide-ranging corridor flagship using interconnected forest habitats across interior plateaux and ghats. Does not represent live GBIF counts.",
    },
    {
      id: "sambar",
      name: "Sambar Deer",
      nameOr: "ସମ୍ବର ହରିଣ",
      sci: "Rusa unicolor",
      cls: "VU",
      color: "#C98A4B",
      dist: "Northern Plateau · Eastern Ghats · Central Tableland",
      zones: ["Northern Plateau", "Eastern Ghats", "Central Tableland"],
      note: "Illustrative context: forest browser typically associated with intact mixed-deciduous and sal canopy mosaics. Does not represent live GBIF counts.",
    },
    {
      id: "hornbill",
      name: "Indian Grey Hornbill",
      nameOr: "ଭାରତୀୟ ଧୂସର ଧନେଶ",
      sci: "Ocyceros birostris",
      cls: "LC",
      color: "#456B52",
      dist: "Mature deciduous & riverine groves",
      zones: ["Northern Plateau", "Eastern Ghats", "Central Tableland"],
      note: "Illustrative context: cavity-nesting frugivore relying on mature canopy trees along Odisha’s interior plateaus and river valleys. Does not represent live GBIF counts.",
    },
    {
      id: "turtle",
      name: "Olive Ridley Sea Turtle",
      nameOr: "ଅଲିଭ ରିଡ୍ଲେ ସାମୁଦ୍ରିକ କଇଁଛ",
      sci: "Lepidochelys olivacea",
      cls: "VU",
      color: "#C98A4B",
      dist: "Gahirmatha · Devi · Rushikulya coast",
      zones: ["Coastal Plains"],
      note: "Illustrative context: seasonal mass-nesting marine reptile along Odisha’s coastal barrier beaches and estuarine mouths. Does not represent live GBIF counts.",
    },
    {
      id: "croc",
      name: "Mugger Crocodile",
      nameOr: "ମଗର କୁମ୍ଭୀର",
      sci: "Crocodylus palustris",
      cls: "VU",
      color: "#C98A4B",
      dist: "Mahanadi Satkosia Gorge · Coastal rivers",
      zones: ["Central Tableland", "Coastal Plains"],
      note: "Illustrative context: freshwater basking reptile documented in Satkosia gorge stretches and coastal estuarine waterways. Does not represent live GBIF counts.",
    },
  ];

  function speciesIcon(kind) {
    const G = "var(--accent)";
    const P = "var(--surface)";
    if (kind === "tiger") {
      return `<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="42" fill="${G}"/><circle cx="38" cy="34" r="10" fill="${G}"/><circle cx="82" cy="34" r="10" fill="${G}"/><path d="M52 78 q8 8 16 0" stroke="${P}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M44 56 q-6 -14 2 -26 M60 54 q0 -16 8 -24 M76 56 q6 -14 -2 -26" stroke="${P}" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="50" cy="54" r="3" fill="${P}"/><circle cx="70" cy="54" r="3" fill="${P}"/></svg>`;
    }
    if (kind === "elephant") {
      return `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M24 74 C24 48 42 34 60 34 C78 34 96 48 96 74 C96 88 88 96 74 96 L46 96 C32 96 24 88 24 74 Z" fill="${G}"/><path d="M36 42 C30 56 26 68 28 80 C29 88 22 92 18 88 C14 84 22 76 23 68 C25 58 29 50 34 42 Z" fill="${G}"/><ellipse cx="66" cy="58" rx="10" ry="14" fill="${P}" opacity="0.22"/><circle cx="36" cy="50" r="3" fill="${P}"/></svg>`;
    }
    if (kind === "sambar") {
      return `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M44 52 C44 34 56 26 64 26 C72 26 80 36 80 54 C80 70 72 80 62 80 C52 80 44 68 44 52 Z" fill="${G}"/><path d="M58 28 C54 14 58 6 66 2 C60 12 64 20 66 26 M70 26 C76 14 84 8 94 6 C84 16 80 22 76 28" stroke="${G}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="48" cy="48" r="3" fill="${P}"/></svg>`;
    }
    if (kind === "hornbill") {
      return `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M42 66 C42 44 58 34 72 36 C80 37 86 44 84 52 C82 60 72 66 62 66 C52 66 42 70 42 66 Z" fill="${G}"/><path d="M84 50 C92 46 102 44 108 48 C104 52 96 54 88 56 Z" fill="${G}"/><path d="M74 30 C78 26 84 26 86 30 C82 34 76 34 74 30 Z" fill="${G}"/><circle cx="70" cy="44" r="3" fill="${P}"/></svg>`;
    }
    if (kind === "turtle") {
      return `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M48 78 C48 56 64 44 78 46 C92 48 100 60 98 72 C96 84 82 90 66 88 C54 86 48 82 48 78 Z" fill="${G}"/><path d="M28 74 C20 70 12 70 10 76 C8 82 14 86 22 86 C28 86 34 82 36 78 Z" fill="${G}"/><path d="M60 88 C62 96 68 100 74 98 C78 96 76 90 72 88 Z" fill="${G}"/><circle cx="24" cy="72" r="3" fill="${P}"/></svg>`;
    }
    return `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M20 70 C20 60 36 54 52 54 C72 54 92 58 102 70 C96 76 78 80 56 80 C36 80 20 78 20 70 Z" fill="${G}"/><path d="M18 66 L10 64 L18 62 M14 70 L8 70 L14 68" stroke="${G}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M52 54 L56 48 L60 54 M68 54 L72 48 L76 54 M84 56 L88 50 L92 58" stroke="${G}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="34" cy="62" r="3" fill="${P}"/></svg>`;
  }

  const I18N = {
    en: {
      brandTitle: "Odisha Forest Explorer",
      navOverview: "Overview",
      navMap: "Map",
      navForest: "Forest",
      navBio: "Biodiversity",
      navSpecies: "Species",
      navDetail: "Profile",
      navMethods: "Methodology",
      searchShort: "Search",
      tourBtn: "Tour",
      barCanopy: "Canopy:",
      barLoss: "Loss (2001–25):",
      barGbif: "GBIF:",
      spotlightBtn: "Spotlight",
      profileBtn: "Full Brief ↓",
      clearBtn: "Clear",
      heroEyebrow: "Open ecological baseline · Hansen GFC 2025 v1.13 & GBIF DwC-A Pipeline",
      heroTitle: "Tree cover, annual canopy loss, and documented biodiversity across Odisha’s thirty districts.",
      heroSubtitle:
        "Built directly on Survey of India 30-district boundaries, Hansen GFC 2000–2025 v1.13 rasters (30% primary & 10% sensitivity canopy thresholds), and the processed Odisha GBIF Darwin Core Archive (0027038-261118162104854, 2000–2025, valid ≤1,000 m or unreported uncertainty retained with disclosure).",
      openSpotlight: "Open district spotlight",
      startTour: "Start 2-minute tour",
      openHelp: "Open help guide",
      kpiDistLabel: "Districts in scope",
      kpiAreaLabel: "Baseline canopy area",
      kpiLossLabel: "Cumulative loss (2001–25)",
      kpiGbifLabel: "Eligible GBIF records",
      kpiSppLabel: "District species sum",
      mapEyebrow: "Spatial Overview · EPSG:4326 Real Polygons",
      mapTitle: "District explorer",
      mapLead: "Click any of Odisha’s 30 districts to inspect baseline tree cover, annual canopy loss playback (2001–2025), and QC-filtered GBIF coverage. Drag or scroll to zoom around coastal & interior boundaries.",
      layerForest: "Forest cover",
      layerLoss: "Forest loss",
      layerGbif: "Biodiversity",
      layerCoverage: "Data readiness",
      yearLabel: "Loss year:",
      forestEyebrow: "Hansen GFC 2000–2025 v1.13 · Clipped District Outputs",
      forestTitle: "Forest dynamics & annual canopy loss",
      forestLead: "Compare the primary >=30% canopy threshold against the >=10% open-canopy sensitivity definition across processed districts, inspect dual-axis 2001–2025 annual loss pulses, and compare any two districts side by side.",
      canopyRankTitle: "District canopy ranking",
      lossChartTitle: "Annual tree-cover loss trajectory",
      compareTitle: "A / B district comparison",
      bioEyebrow: "GBIF Occurrences & Sampling Effort · DwC-A Pipeline",
      bioTitle: "Biodiversity occurrences & taxonomic structure",
      bioLead: "Lower documented GBIF counts reflect uneven survey and citizen-science reporting effort — not ecological absence. Explore taxonomic shares, QC exclusions, and effort-vs-richness patterns.",
      richnessTitle: "District GBIF eligibility ranking",
      taxaTitle: "Taxonomic group share (eligible GBIF)",
      qcWaterfallTitle: "GBIF QC pipeline funnel & basis of record",
      scatterTitle: "Sampling effort vs documented species",
      qualityIndicatorsTitle: "QC metrics & sampling-bias indicators",
      galleryEyebrow: "Iconic Odisha Fauna · Illustrated Reference",
      galleryTitle: "Species gallery",
      gallerySub: "Custom illustrated Odisha conservation wildlife medallions. Biome context only — not live wildlife observation counts.",
      galleryFoot: "Click “Highlight habitat” to shade illustrative physiographic zones on the map, or “Details” to expand habitat notes.",
      showHabitat: "Highlight habitat",
      hideHabitat: "Clear habitat",
      detailsBtn: "Details",
      detailEyebrow: "Selected District Evidence Sheet",
      detailTitle: "District profile & print-ready brief",
      printBrief: "Print 1-Page Brief",
      methodsEyebrow: "Provenance, Reproducibility & Open Export",
      methodsTitle: "Methodology, guardrails & 30-district registry",
      exportCsv: "Export CSV (30 districts)",
      exportJson: "Export JSON Bundle",
      pendingWord: "Pending",
      pilotTotalWord: "Pilot Total (left axis)",
      statewideTotalWord: "30-District Sum (left axis)",
      threeYrAvg: "3-yr avg",
    },
    or: {
      brandTitle: "ଓଡ଼ିଶା ବନ ଅନ୍ୱେଷକ",
      navOverview: "ସାରାଂଶ",
      navMap: "ମାନଚିତ୍ର",
      navForest: "ଜଙ୍ଗଲ",
      navBio: "ଜୈବ ବିବିଧତା",
      navSpecies: "ପ୍ରଜାତି",
      navDetail: "ବିବରଣୀ",
      navMethods: "ପଦ୍ଧତି",
      searchShort: "ଖୋଜନ୍ତୁ",
      tourBtn: "ଭ୍ରମଣ",
      barCanopy: "ବନ ଆବରଣ:",
      barLoss: "କ୍ଷୟ (୨୦୦୧–୨୫):",
      barGbif: "GBIF:",
      spotlightBtn: "ଆଲୋକପାତ",
      profileBtn: "ସମ୍ପୂର୍ଣ୍ଣ ବିବରଣୀ ↓",
      clearBtn: "ସଫା",
      heroEyebrow: "ମୁକ୍ତ ପରିବେଶ ତଥ୍ୟ · Hansen GFC 2025 v1.13 ଏବଂ GBIF",
      heroTitle: "ଓଡ଼ିଶାର ୩୦ଟି ଜିଲ୍ଲାରେ ବୃକ୍ଷ ଆବରଣ, ବାର୍ଷିକ ବନ କ୍ଷୟ ଏବଂ ନଥିଭୁକ୍ତ ଜୈବ ବିବିଧତା।",
      heroSubtitle:
        "୩୦ ଜିଲ୍ଲା ସୀମା, Hansen GFC v1.13 ବନ ତଥ୍ୟ (>=୩୦% ଏବଂ >=୧୦% ସ୍ତର) ଏବଂ ଯାଞ୍ଚ ହୋଇଥିବା GBIF ତଥ୍ୟ (0027038-261118162104854, ୨୦୦୦–୨୦୨୫, ≤୧,୦୦୦ ମି. ବା ଅଜ୍ଞାତ ଅନିଶ୍ଚିତତା ପ୍ରକାଶ ସହିତ ରଖାଯାଇଛି) ଉପରେ ଆଧାରିତ।",
      openSpotlight: "ଜିଲ୍ଲା ଆଲୋକପାତ ଖୋଲନ୍ତୁ",
      startTour: "୨ ମିନିଟ୍ ପରିଚୟ ଆରମ୍ଭ",
      openHelp: "ସହାୟତା ଗାଇଡ୍",
      kpiDistLabel: "ମୋଟ ଜିଲ୍ଲା",
      kpiAreaLabel: "ମୂଳ ବନ କ୍ଷେତ୍ର",
      kpiLossLabel: "ମୋଟ କ୍ଷୟ (୨୦୦୧–୨୫)",
      kpiGbifLabel: "GBIF ଯୋଗ୍ୟ ତଥ୍ୟ",
      kpiSppLabel: "ଜିଲ୍ଲା ପ୍ରଜାତି ସମଷ୍ଟି",
      mapEyebrow: "ଭୌଗୋଳିକ ମାନଚିତ୍ର · ୩୦ ଜିଲ୍ଲା ସୀମା",
      mapTitle: "ଜିଲ୍ଲା ଅନ୍ୱେଷକ ମାନଚିତ୍ର",
      mapLead: "ଯେକୌଣସି ଜିଲ୍ଲା ଉପରେ କ୍ଲିକ୍ କରି ବନ ଆବରଣ, ବାର୍ଷିକ କ୍ଷୟ ଏବଂ GBIF ତଥ୍ୟ ଦେଖନ୍ତୁ।",
      layerForest: "ବନ ଆବରଣ",
      layerLoss: "ବନ କ୍ଷୟ",
      layerGbif: "ଜୈବ ବିବିଧତା",
      layerCoverage: "ତଥ୍ୟ ପ୍ରସ୍ତୁତି",
      yearLabel: "କ୍ଷୟ ବର୍ଷ:",
      forestEyebrow: "Hansen GFC 2000–2025 v1.13 · ଜିଲ୍ଲା ତଥ୍ୟ",
      forestTitle: "ବନ ଗତିଶୀଳତା ଓ ବାର୍ଷିକ କ୍ଷୟ",
      forestLead: ">=୩୦% ଏବଂ >=୧୦% ଆବରଣ ସ୍ତର ତୁଳନା କରନ୍ତୁ ଏବଂ ଜିଲ୍ଲା ମଧ୍ୟରେ ତୁଳନା ଦେଖନ୍ତୁ।",
      canopyRankTitle: "ଜିଲ୍ଲା ବନ ଆବରଣ ତାଲିକା",
      lossChartTitle: "ବାର୍ଷିକ ବୃକ୍ଷ ଆବରଣ କ୍ଷୟ ଧାରା",
      compareTitle: "କ / ଖ ଜିଲ୍ଲା ତୁଳନା",
      bioEyebrow: "GBIF ତଥ୍ୟ ଓ ନମୁନା ପ୍ରୟାସ · DwC-A ଯାଞ୍ଚ",
      bioTitle: "ଜୈବ ବିବିଧତା ଓ ବର୍ଗୀକରଣ ଗଠନ",
      bioLead: "କମ୍ GBIF ତଥ୍ୟ ଅର୍ଥ ପ୍ରଜାତିର ଅନୁପସ୍ଥିତି ନୁହେଁ, ବରଂ ସର୍ବେକ୍ଷଣ ପ୍ରୟାସର ପାର୍ଥକ୍ୟକୁ ସୂଚାଏ।",
      richnessTitle: "ଜିଲ୍ଲା GBIF ଯୋଗ୍ୟତା ତାଲିକା",
      taxaTitle: "ବର୍ଗୀକରଣ ଅଂଶ (ଯୋଗ୍ୟ GBIF)",
      qcWaterfallTitle: "GBIF ଗୁଣବତ୍ତା ଯାଞ୍ଚ ପ୍ରବାହ",
      scatterTitle: "ନମୁନା ପ୍ରୟାସ ବନାମ ପ୍ରଜାତି ସଂଖ୍ୟା",
      qualityIndicatorsTitle: "ଗୁଣବତ୍ତା ଯାଞ୍ଚ ସୂଚକ",
      galleryEyebrow: "ଓଡ଼ିଶାର ପ୍ରମୁଖ ବନ୍ୟପ୍ରାଣୀ · ଉଦାହରଣ ଚିତ୍ରଣ",
      galleryTitle: "ପ୍ରଜାତି ଗ୍ୟାଲେରୀ",
      gallerySub: "ଉଦାହରଣମୂଳକ ସଂରକ୍ଷଣ ବନ୍ୟପ୍ରାଣୀ ଚିତ୍ରଣ — ବାସ୍ତବ GBIF ଗଣନା ନୁହେଁ।",
      galleryFoot: "ମାନଚିତ୍ରରେ ବାସସ୍ଥାନ ଅଞ୍ଚଳ ଦେଖିବା ପାଇଁ 'ବାସସ୍ଥାନ ଦେଖାନ୍ତୁ' କ୍ଲିକ୍ କରନ୍ତୁ।",
      showHabitat: "ବାସସ୍ଥାନ ଦେଖାନ୍ତୁ",
      hideHabitat: "ବାସସ୍ଥାନ ହଟାନ୍ତୁ",
      detailsBtn: "ବିବରଣୀ",
      detailEyebrow: "ଚୟନିତ ଜିଲ୍ଲା ପ୍ରମାଣପତ୍ର",
      detailTitle: "ଜିଲ୍ଲା ପ୍ରୋଫାଇଲ୍ ଓ ପ୍ରିଣ୍ଟ୍ ସାରାଂଶ",
      printBrief: "୧-ପୃଷ୍ଠା ପ୍ରିଣ୍ଟ୍",
      methodsEyebrow: "ଉତ୍ସ, ଯାଞ୍ଚ ଓ ମୁକ୍ତ ରପ୍ତାନି",
      methodsTitle: "ପଦ୍ଧତି, ସତର୍କତା ଏବଂ ୩୦ ଜିଲ୍ଲା ତାଲିକା",
      exportCsv: "CSV ରପ୍ତାନି (୩୦ ଜିଲ୍ଲା)",
      exportJson: "JSON ରପ୍ତାନି",
      pendingWord: "ବାକି ଅଛି",
      pilotTotalWord: "ପାଇଲଟ୍ ମୋଟ (ବାମ ଅକ୍ଷ)",
      statewideTotalWord: "୩୦-ଜିଲ୍ଲା ସମଷ୍ଟି (ବାମ ଅକ୍ଷ)",
      threeYrAvg: "୩-ବର୍ଷ ହାରାହାରି",
    },
  };

  const ODIA_DIGITS = ["୦", "୧", "୨", "୩", "୪", "୫", "୬", "୭", "୮", "୯"];

  const state = {
    data: null,
    geojson: null,
    bySlug: new Map(),
    featBySlug: new Map(),
    projector: null,
    selectedSlug: "anugul",
    compareA: "anugul",
    compareB: "puri",
    threshold: 30,
    mapLayer: "forest",
    lossUnit: "ha",
    lossYear: 2025,
    lossRange: "all",
    showMa: true,
    zoneFilter: "all",
    habitatSpecies: null,
    lang: "en",
    theme: "light",
    soundOn: false,
    playing: false,
    playTimer: null,
    typeTimer: null,
    pan: { k: 1, tx: 0, ty: 0 },
    tourIndex: 0,
  };

  /* -------------------- Sound Synthesizer (Opt-in & Persisted) -------------------- */
  const Snd = (() => {
    let ctx = null;
    try {
      if (localStorage.getItem("odisha_explorer_sound") === "1") state.soundOn = true;
    } catch (_) {}
    function tone(freq, dur = 0.055, vol = 0.03) {
      if (!state.soundOn) return;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!ctx) ctx = new AC();
        if (ctx.state === "suspended") ctx.resume();
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = "sine";
        o.frequency.value = freq;
        g.gain.setValueAtTime(vol, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
        o.connect(g);
        g.connect(ctx.destination);
        o.start();
        o.stop(ctx.currentTime + dur);
      } catch (_) {}
    }
    return {
      click: () => tone(520, 0.04, 0.025),
      select: () => {
        tone(520, 0.06, 0.025);
        setTimeout(() => tone(780, 0.08, 0.025), 60);
      },
      open: () => tone(440, 0.08, 0.03),
      step: () => tone(587, 0.055, 0.025),
    };
  })();

  function setSound(on) {
    state.soundOn = Boolean(on);
    const btn = document.getElementById("sound-toggle");
    const off = document.getElementById("sound-icon-off");
    const onI = document.getElementById("sound-icon-on");
    if (btn) btn.setAttribute("aria-pressed", String(state.soundOn));
    if (off) off.toggleAttribute("hidden", state.soundOn);
    if (onI) onI.toggleAttribute("hidden", !state.soundOn);
    try {
      localStorage.setItem("odisha_explorer_sound", state.soundOn ? "1" : "0");
    } catch (_) {}
  }

  /* -------------------- Helpers -------------------- */
  function L(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function animateNumber(el, finalVal, decimals = 0, suffix = "", dur = 820) {
    if (!el) return;
    if (finalVal === null || finalVal === undefined || Number.isNaN(Number(finalVal))) {
      el.textContent = L("pendingWord");
      return;
    }
    if (prefersReduced) {
      el.textContent = fmtNum(finalVal, decimals, suffix);
      return;
    }
    const start = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - start) / dur);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = fmtNum(Number(finalVal) * ease, decimals, suffix);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function toDisplayDigits(str) {
    const s = String(str ?? "");
    if (state.lang !== "or") return s;
    return s.replace(/\d/g, (d) => ODIA_DIGITS[Number(d)] || d);
  }

  function fmtNum(v, decimals = 0, suffix = "") {
    if (v === null || v === undefined || Number.isNaN(Number(v))) return "—";
    const formatted = Number(v).toLocaleString("en-IN", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    return toDisplayDigits(formatted + suffix);
  }

  function getDistrictMeta(slug) {
    return DISTRICT_META[slug] || { zone: "Odisha", or: slug, abbr: slug.slice(0, 3).toUpperCase(), note: "" };
  }

  function getDistrictName(d) {
    if (!d) return "—";
    const m = getDistrictMeta(d.district_slug);
    return state.lang === "or" ? m.or : d.district;
  }

  function getForestSummary(d, thr = state.threshold) {
    if (!d || !d.forest_available) return null;
    return thr === 10 ? d.forest_10 : d.forest_30;
  }

  function getForestAnnual(d, thr = state.threshold) {
    if (!d || !d.forest_available) return [];
    return thr === 10 ? (d.forest_annual_10 || []) : (d.forest_annual_30 || []);
  }

  function getAnnualLossEntry(d, year = state.lossYear, thr = state.threshold) {
    const arr = getForestAnnual(d, thr);
    return arr.find((r) => Number(r.year) === Number(year)) || null;
  }

  function computePilotTotals(thr = state.threshold) {
    let landHa = 0;
    let canopyHa = 0;
    let lossHa = 0;
    let availableCount = 0;
    const yearMap = new Map();
    for (const d of state.data.districts) {
      const f = getForestSummary(d, thr);
      if (f) {
        availableCount += 1;
        landHa += Number(f.mapped_land_area_ha || 0);
        canopyHa += Number(f.baseline_canopy_area_ha || 0);
        lossHa += Number(f.cumulative_loss_area_ha_2001_2025 || 0);
      }
      for (const row of getForestAnnual(d, thr)) {
        const prev = yearMap.get(row.year) || 0;
        yearMap.set(row.year, prev + Number(row.annual_loss_area_ha || 0));
      }
    }
    let peakYear = null;
    let peakHa = -1;
    for (const [yr, ha] of yearMap.entries()) {
      if (ha > peakHa) {
        peakHa = ha;
        peakYear = yr;
      }
    }
    return {
      availableCount,
      landHa,
      canopyHa,
      lossHa,
      canopyPct: landHa > 0 ? (100 * canopyHa) / landHa : null,
      lossPctCanopy: canopyHa > 0 ? (100 * lossHa) / canopyHa : null,
      yearMap,
      peakYear,
      peakHa: peakHa >= 0 ? peakHa : null,
    };
  }

  /* -------------------- Theme & Language & URL Sync -------------------- */
  function applyTheme(next) {
    state.theme = next === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("theme-toggle");
    const sun = document.getElementById("theme-icon-sun");
    const moon = document.getElementById("theme-icon-moon");
    if (btn) btn.setAttribute("aria-pressed", String(state.theme === "dark"));
    if (sun) sun.toggleAttribute("hidden", state.theme !== "dark");
    if (moon) moon.toggleAttribute("hidden", state.theme === "dark");
    try {
      localStorage.setItem("odisha_explorer_theme", state.theme);
    } catch (_) {}
  }

  function applyTranslations() {
    const dict = I18N[state.lang] || I18N.en;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.textContent = state.lang === "or" ? "EN" : "ଓଡ଼ିଆ";
      langBtn.setAttribute("aria-pressed", String(state.lang === "or"));
    }
    document.documentElement.lang = state.lang === "or" ? "or" : "en";
  }

  function syncHash() {
    try {
      const params = new URLSearchParams();
      params.set("district", state.selectedSlug);
      params.set("layer", state.mapLayer);
      params.set("thr", String(state.threshold));
      params.set("year", String(state.lossYear));
      if (state.zoneFilter !== "all") params.set("zone", state.zoneFilter);
      if (state.lang !== "en") params.set("lang", state.lang);
      const target = "#" + params.toString();
      if (window.location.hash !== target) {
        history.replaceState(null, "", target);
      }
    } catch (_) {}
  }

  function restoreFromHash() {
    try {
      const savedTheme = localStorage.getItem("odisha_explorer_theme");
      if (savedTheme === "dark" || savedTheme === "light") applyTheme(savedTheme);
    } catch (_) {}
    const h = window.location.hash.replace(/^#/, "");
    if (!h || !h.includes("=")) return;
    const p = new URLSearchParams(h);
    const d = p.get("district");
    if (d && state.bySlug.has(d)) state.selectedSlug = d;
    const l = p.get("layer");
    if (["forest", "loss", "gbif", "coverage"].includes(l)) state.mapLayer = l;
    const t = Number(p.get("thr"));
    if (t === 10 || t === 30) state.threshold = t;
    const y = Number(p.get("year"));
    if (y >= 2001 && y <= 2025) state.lossYear = y;
    const z = p.get("zone");
    if (z) state.zoneFilter = z;
    if (p.get("lang") === "or") state.lang = "or";
  }

  /* -------------------- GeoJSON Projection & Real SVG Map -------------------- */
  function buildProjector(geojson, width = 680, height = 540, pad = 28) {
    let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;
    const scanRing = (ring) => {
      for (const pt of ring) {
        if (pt[0] < minLon) minLon = pt[0];
        if (pt[0] > maxLon) maxLon = pt[0];
        if (pt[1] < minLat) minLat = pt[1];
        if (pt[1] > maxLat) maxLat = pt[1];
      }
    };
    for (const feat of geojson.features) {
      const g = feat.geometry;
      if (g.type === "Polygon") g.coordinates.forEach(scanRing);
      else if (g.type === "MultiPolygon") g.coordinates.forEach((poly) => poly.forEach(scanRing));
    }
    const cosMid = Math.cos(((minLat + maxLat) / 2) * (Math.PI / 180));
    const spanX = (maxLon - minLon) * cosMid || 1;
    const spanY = (maxLat - minLat) || 1;
    const scale = Math.min((width - 2 * pad) / spanX, (height - 2 * pad) / spanY);
    const ox = (width - spanX * scale) / 2;
    const oy = (height - spanY * scale) / 2;
    return {
      project(lon, lat) {
        const x = ox + (lon - minLon) * cosMid * scale;
        const y = oy + (maxLat - lat) * scale;
        return [x, y];
      },
      pathFor(geometry) {
        const ringStr = (ring) =>
          ring
            .map((pt, i) => {
              const [x, y] = this.project(pt[0], pt[1]);
              return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
            })
            .join(" ") + " Z";
        if (geometry.type === "Polygon") return geometry.coordinates.map(ringStr).join(" ");
        if (geometry.type === "MultiPolygon") {
          return geometry.coordinates.map((poly) => poly.map(ringStr).join(" ")).join(" ");
        }
        return "";
      },
      centroid(geometry) {
        let best = [];
        if (geometry.type === "Polygon") best = geometry.coordinates[0] || [];
        else if (geometry.type === "MultiPolygon") {
          best = geometry.coordinates[0][0] || [];
          for (const poly of geometry.coordinates) {
            if ((poly[0] || []).length > best.length) best = poly[0];
          }
        }
        if (!best.length) return [340, 270];
        let sx = 0, sy = 0;
        for (const pt of best) {
          const [x, y] = this.project(pt[0], pt[1]);
          sx += x;
          sy += y;
        }
        return [sx / best.length, sy / best.length];
      },
    };
  }

  function districtFill(d) {
    if (state.mapLayer === "coverage") {
      if (d.forest_available && d.gbif.eligible_occurrence_records > 0) return "#456B52";
      if (d.forest_available) return "#6B9A7B";
      if (d.gbif.eligible_occurrence_records > 0) return "#3B6F7B";
      return "url(#pending-zero-hatch)";
    }
    if (state.mapLayer === "forest") {
      const f = getForestSummary(d);
      if (!f) return "url(#pending-hatch)";
      const pct = Number(f.baseline_canopy_percent_of_mapped_land || 0);
      if (pct >= 25) return "#2B4D38";
      if (pct >= 10) return "#456B52";
      if (pct >= 1) return "#7FA389";
      return "#C3D5C7";
    }
    if (state.mapLayer === "loss") {
      if (!d.forest_available) return "url(#pending-hatch)";
      const row = getAnnualLossEntry(d, state.lossYear);
      if (!row) return "#E9D9C3";
      if (state.lossUnit === "pct") {
        const pct = Number(row.annual_loss_percent_of_baseline_canopy || 0);
        if (pct >= 0.4) return "#9E3B28";
        if (pct >= 0.15) return "#B4694A";
        if (pct >= 0.05) return "#C98A4B";
        return "#E8D4B2";
      }
      const ha = Number(row.annual_loss_area_ha || 0);
      if (ha >= 200) return "#9E3B28";
      if (ha >= 75) return "#B4694A";
      if (ha >= 10) return "#C98A4B";
      return "#E8D4B2";
    }
    /* gbif */
    const cnt = Number(d.gbif.eligible_occurrence_records || 0);
    if (cnt === 0) return "url(#pending-zero-hatch)";
    if (!state.data?.metadata?.gbif_is_synthetic) {
      if (cnt >= 25000) return "#214D58";
      if (cnt >= 10000) return "#3B6F7B";
      if (cnt >= 3000) return "#5C919D";
      return "#93BAC3";
    }
    if (cnt >= 4) return "#214D58";
    if (cnt >= 2) return "#3B6F7B";
    return "#89B0BA";
  }

  function isDarkFill(fill) {
    return ["#2B4D38", "#456B52", "#9E3B28", "#B4694A", "#214D58", "#3B6F7B", "#5C919D"].includes(fill);
  }

  function applyMapTransform() {
    const vp = document.getElementById("map-viewport");
    const status = document.getElementById("map-zoom-status");
    if (!vp) return;
    vp.setAttribute("transform", `translate(${state.pan.tx.toFixed(1)}, ${state.pan.ty.toFixed(1)}) scale(${state.pan.k.toFixed(2)})`);
    if (status) {
      status.textContent = `Zoom ${toDisplayDigits(state.pan.k.toFixed(1))}× · Drag or scroll to zoom`;
    }
  }

  function triggerMapRipple(cx, cy) {
    const layer = document.getElementById("map-ripple-layer");
    if (!layer) return;
    layer.innerHTML = "";
    const ns = "http://www.w3.org/2000/svg";
    const c = document.createElementNS(ns, "circle");
    c.setAttribute("cx", cx.toFixed(1));
    c.setAttribute("cy", cy.toFixed(1));
    c.setAttribute("r", "12");
    c.setAttribute("fill", "none");
    c.setAttribute("stroke", "var(--accent-strong)");
    c.setAttribute("stroke-width", "2.2");
    c.setAttribute("class", "map-ripple");
    layer.appendChild(c);
  }

  function initMap() {
    const pathsLayer = document.getElementById("map-paths-layer");
    const labelsLayer = document.getElementById("map-labels-layer");
    const svg = document.getElementById("district-map");
    if (!pathsLayer || !labelsLayer || !svg || !state.geojson) return;

    state.projector = buildProjector(state.geojson, 680, 540, 28);
    pathsLayer.innerHTML = "";
    labelsLayer.innerHTML = "";
    const ns = "http://www.w3.org/2000/svg";

    for (const feat of state.geojson.features) {
      const slug = feat.properties.district_slug;
      const d = state.bySlug.get(slug);
      if (!d) continue;
      const meta = getDistrictMeta(slug);
      const [cx, cy] = state.projector.centroid(feat.geometry);
      feat._cx = cx;
      feat._cy = cy;

      const path = document.createElementNS(ns, "path");
      path.setAttribute("d", state.projector.pathFor(feat.geometry));
      path.setAttribute("class", "district-path");
      path.setAttribute("data-slug", slug);
      path.setAttribute("tabindex", "0");
      path.setAttribute("role", "button");
      path.setAttribute("aria-label", `${d.district} (${meta.zone})`);

      path.addEventListener("mouseenter", (ev) => showMapTooltip(ev, d));
      path.addEventListener("mousemove", (ev) => showMapTooltip(ev, d));
      path.addEventListener("mouseleave", hideMapTooltip);
      path.addEventListener("click", () => {
        if (state._justDragged) return;
        Snd.select();
        selectDistrict(slug, { ripple: true });
      });
      path.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          Snd.select();
          selectDistrict(slug, { ripple: true });
        }
      });
      pathsLayer.appendChild(path);

      const label = document.createElementNS(ns, "text");
      label.setAttribute("x", cx.toFixed(1));
      label.setAttribute("y", (cy + 3).toFixed(1));
      label.setAttribute("class", "district-label");
      label.setAttribute("data-slug", slug);
      label.textContent = meta.abbr;
      labelsLayer.appendChild(label);
    }

    /* Drag-to-pan on SVG */
    let dragging = false;
    let startX = 0, startY = 0, origTx = 0, origTy = 0;
    svg.addEventListener("pointerdown", (ev) => {
      if (ev.button !== 0) return;
      dragging = true;
      state._justDragged = false;
      startX = ev.clientX;
      startY = ev.clientY;
      origTx = state.pan.tx;
      origTy = state.pan.ty;
      svg.classList.add("dragging");
    });
    window.addEventListener("pointermove", (ev) => {
      if (!dragging) return;
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (Math.hypot(dx, dy) > 4) state._justDragged = true;
      state.pan.tx = Math.max(-360, Math.min(360, origTx + dx));
      state.pan.ty = Math.max(-280, Math.min(280, origTy + dy));
      applyMapTransform();
    });
    window.addEventListener("pointerup", () => {
      if (!dragging) return;
      dragging = false;
      svg.classList.remove("dragging");
      setTimeout(() => { state._justDragged = false; }, 30);
    });

    /* Mouse wheel zoom centered on cursor inside map stage */
    const stage = document.getElementById("map-stage");
    if (stage) {
      stage.addEventListener(
        "wheel",
        (ev) => {
          ev.preventDefault();
          const rect = svg.getBoundingClientRect();
          const px = ((ev.clientX - rect.left) / Math.max(1, rect.width)) * 680;
          const py = ((ev.clientY - rect.top) / Math.max(1, rect.height)) * 540;
          const factor = ev.deltaY < 0 ? 1.18 : 0.85;
          const nextK = Math.max(1, Math.min(3.8, state.pan.k * factor));
          if (nextK <= 1.02) {
            state.pan = { k: 1, tx: 0, ty: 0 };
          } else {
            const worldX = (px - state.pan.tx) / state.pan.k;
            const worldY = (py - state.pan.ty) / state.pan.k;
            state.pan.k = nextK;
            state.pan.tx = Math.max(-360, Math.min(360, px - worldX * nextK));
            state.pan.ty = Math.max(-280, Math.min(280, py - worldY * nextK));
          }
          applyMapTransform();
        },
        { passive: false }
      );
    }

    applyMapTransform();
  }

  function showMapTooltip(ev, d) {
    const tooltip = document.getElementById("map-tooltip");
    const stage = document.getElementById("map-stage");
    if (!tooltip || !stage) return;
    const rect = stage.getBoundingClientRect();
    const meta = getDistrictMeta(d.district_slug);
    const f = getForestSummary(d);
    const yrEntry = getAnnualLossEntry(d, state.lossYear);

    const appMeta = state.data?.metadata || {};
    const forestLine = f
      ? `Canopy (>=${state.threshold}%): <strong>${fmtNum(f.baseline_canopy_percent_of_mapped_land, 2, "%")}</strong> (${fmtNum(f.baseline_canopy_area_ha, 0, " ha")})`
      : "Forest: <em>Pending raster processing</em>";
    const lossLine = f
      ? `${state.lossYear} loss: <strong>${yrEntry ? fmtNum(yrEntry.annual_loss_area_ha, 1, " ha") : "0.0 ha"}</strong> · 2001–25: ${fmtNum(f.cumulative_loss_area_ha_2001_2025, 0, " ha")}`
      : `Loss series: <em>Pending (${fmtNum(appMeta.forest_districts_pending)}/${fmtNum(appMeta.district_count)})</em>`;
    const gbifTag = appMeta.gbif_is_synthetic ? "GBIF (Demo)" : "GBIF";
    const gbifLine = d.gbif.eligible_occurrence_records > 0
      ? `${gbifTag}: <strong>${fmtNum(d.gbif.eligible_occurrence_records)}</strong> eligible (${fmtNum(d.gbif.unique_species_count)} spp.)`
      : `${gbifTag}: <em>0 documented records</em>`;

    tooltip.innerHTML = `
      <div style="font-weight:600;margin-bottom:3px">${escapeHtml(getDistrictName(d))} <span style="opacity:0.75;font-weight:400">· ${escapeHtml(meta.zone)}</span></div>
      <div>${forestLine}</div>
      <div>${lossLine}</div>
      <div>${gbifLine}</div>
    `;
    tooltip.hidden = false;
    const tipW = tooltip.offsetWidth || 230;
    const tipH = tooltip.offsetHeight || 82;
    const left = Math.max(8, Math.min(ev.clientX - rect.left + 12, rect.width - tipW - 8));
    const top = Math.max(8, Math.min(ev.clientY - rect.top + 12, rect.height - tipH - 8));
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
  }

  function hideMapTooltip() {
    const tooltip = document.getElementById("map-tooltip");
    if (tooltip) tooltip.hidden = true;
  }

  function renderMap() {
    const svg = document.getElementById("district-map");
    const pathsLayer = document.getElementById("map-paths-layer");
    const labelsLayer = document.getElementById("map-labels-layer");
    if (!pathsLayer || !labelsLayer) return;
    if (svg) svg.classList.toggle("has-selection", Boolean(state.selectedSlug));

    const activeSp = state.habitatSpecies ? SPECIES_DEF.find((s) => s.id === state.habitatSpecies) : null;
    const habBanner = document.getElementById("habitat-banner");
    const habText = document.getElementById("habitat-banner-text");
    if (habBanner && habText) {
      if (activeSp) {
        habText.innerHTML = `<strong>Illustrative Habitat Zone Highlight:</strong> ${escapeHtml(state.lang === "or" ? activeSp.nameOr : activeSp.name)} (<em>${escapeHtml(activeSp.sci)}</em>) — ${escapeHtml(activeSp.zones.join(", "))}. <em>Biome reference only, NOT live wildlife counts.</em>`;
        habBanner.hidden = false;
      } else {
        habBanner.hidden = true;
      }
    }

    const fillMap = new Map();
    pathsLayer.querySelectorAll(".district-path").forEach((el) => {
      const slug = el.getAttribute("data-slug");
      const d = state.bySlug.get(slug);
      if (!d) return;
      const meta = getDistrictMeta(slug);
      const fill = districtFill(d);
      fillMap.set(slug, fill);
      el.setAttribute("fill", fill);
      const inZone = state.zoneFilter === "all" || meta.zone === state.zoneFilter;
      const inHab = !activeSp || activeSp.zones.includes(meta.zone);
      el.classList.toggle("zone-dim", !inZone);
      el.classList.toggle("hab-dim", Boolean(activeSp && !inHab));
      el.classList.toggle("hab-hit", Boolean(activeSp && inHab));
      el.classList.toggle("selected", slug === state.selectedSlug);
    });

    const selectedNode = state.selectedSlug
      ? pathsLayer.querySelector(`.district-path[data-slug="${state.selectedSlug}"]`)
      : null;
    if (selectedNode) pathsLayer.appendChild(selectedNode);

    labelsLayer.querySelectorAll(".district-label").forEach((lbl) => {
      const slug = lbl.getAttribute("data-slug");
      const meta = getDistrictMeta(slug);
      const inZone = state.zoneFilter === "all" || meta.zone === state.zoneFilter;
      const inHab = !activeSp || activeSp.zones.includes(meta.zone);
      lbl.classList.toggle("zone-dim", !inZone || (Boolean(activeSp) && !inHab));
      lbl.classList.toggle("on-dark", isDarkFill(fillMap.get(slug)));
    });

    /* Mode badge & controls */
    const modePill = document.getElementById("map-active-mode-pill");
    const yearBox = document.getElementById("year-player-box");
    const unitBox = document.getElementById("loss-unit-group");
    if (yearBox) yearBox.style.opacity = state.mapLayer === "loss" ? "1" : "0.62";
    if (unitBox) unitBox.style.opacity = state.mapLayer === "loss" ? "1" : "0.55";

    const appMeta = state.data?.metadata || {};
    const isStatewide = appMeta.forest_data_status === "statewide";
    const isSynthGbif = Boolean(appMeta.gbif_is_synthetic);
    const scopeSuffix = isStatewide
      ? `${fmtNum(appMeta.district_count)}/${fmtNum(appMeta.district_count)} processed`
      : `${fmtNum(appMeta.forest_districts_available)} pilot real / ${fmtNum(appMeta.forest_districts_pending)} pending`;

    if (modePill) {
      if (state.mapLayer === "forest") {
        modePill.textContent = `Layer: Baseline canopy (>=${state.threshold}%) · ${scopeSuffix}`;
      } else if (state.mapLayer === "loss") {
        modePill.textContent = `Layer: Annual loss (${state.lossYear}, ${state.lossUnit === "pct" ? "% forest" : "ha"}) · ${scopeSuffix}`;
      } else if (state.mapLayer === "gbif") {
        modePill.textContent = isSynthGbif
          ? "Layer: Eligible GBIF records (Synthetic Demo fixture)"
          : `Layer: Eligible GBIF records (DwC-A ${appMeta.gbif_nonzero_districts}/30 districts)`;
      } else {
        modePill.textContent = isStatewide && !isSynthGbif
          ? "Layer: Data readiness (30/30 Hansen GFC + Verified GBIF)"
          : "Layer: Pipeline readiness (Hansen Pilot vs Demo GBIF)";
      }
    }

    renderMapLegend();
    renderMapSelection();
  }

  function renderMapLegend() {
    const leg = document.getElementById("map-legend");
    if (!leg) return;
    const appMeta = state.data?.metadata || {};
    const isStatewide = appMeta.forest_data_status === "statewide";
    const isSynthGbif = Boolean(appMeta.gbif_is_synthetic);
    let items = [];
    if (state.mapLayer === "forest") {
      items = [
        { swatch: "#2B4D38", label: ">=25% canopy" },
        { swatch: "#456B52", label: "10–25%" },
        { swatch: "#7FA389", label: "1–10%" },
        { swatch: "#C3D5C7", label: isStatewide ? "<1% canopy" : "<1% (Puri)" },
      ];
      if (!isStatewide) {
        items.push({ swatch: "repeating-linear-gradient(45deg,var(--pending-fill),var(--pending-fill) 4px,var(--pending-stripe) 4px,var(--pending-stripe) 6px)", label: `Pending raster (${appMeta.forest_districts_pending})` });
      }
    } else if (state.mapLayer === "loss") {
      const unitLbl = state.lossUnit === "pct" ? ["<0.05%", "0.05–0.15%", "0.15–0.4%", ">=0.4%"] : ["<10 ha", "10–75 ha", "75–200 ha", ">=200 ha"];
      items = [
        { swatch: "#E8D4B2", label: unitLbl[0] },
        { swatch: "#C98A4B", label: unitLbl[1] },
        { swatch: "#B4694A", label: unitLbl[2] },
        { swatch: "#9E3B28", label: unitLbl[3] },
      ];
      if (!isStatewide) {
        items.push({ swatch: "repeating-linear-gradient(45deg,var(--pending-fill),var(--pending-fill) 4px,var(--pending-stripe) 4px,var(--pending-stripe) 6px)", label: `Pending (${appMeta.forest_districts_pending})` });
      }
    } else if (state.mapLayer === "gbif") {
      if (isSynthGbif) {
        items = [
          { swatch: "#214D58", label: ">=4 eligible (Demo)" },
          { swatch: "#3B6F7B", label: "2–3 eligible" },
          { swatch: "#89B0BA", label: "1 eligible" },
          { swatch: "repeating-linear-gradient(-45deg,var(--surface2),var(--surface2) 4px,var(--pending-stripe) 4px,var(--pending-stripe) 6px)", label: `0 records (${appMeta.gbif_zero_record_districts})` },
        ];
      } else {
        items = [
          { swatch: "#214D58", label: ">=25,000 eligible" },
          { swatch: "#3B6F7B", label: "10,000–24,999" },
          { swatch: "#5C919D", label: "3,000–9,999" },
          { swatch: "#93BAC3", label: "<3,000 (presence)" },
        ];
      }
    } else {
      if (isStatewide && !isSynthGbif) {
        items = [
          { swatch: "#456B52", label: `Hansen GFC v1.13 + Verified GBIF (${appMeta.district_count})` },
        ];
      } else {
        items = [
          { swatch: "#456B52", label: `Forest + GBIF (${appMeta.forest_districts_available})` },
          { swatch: "#3B6F7B", label: "GBIF only (3)" },
          { swatch: "repeating-linear-gradient(-45deg,var(--surface2),var(--surface2) 4px,var(--pending-stripe) 4px,var(--pending-stripe) 6px)", label: `Pending Forest / 0 GBIF (${appMeta.gbif_zero_record_districts})` },
        ];
      }
    }
    leg.innerHTML = items
      .map(
        (it) =>
          `<span style="display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)">
            <span style="width:14px;height:14px;border-radius:4px;border:1px solid var(--line);background:${it.swatch};display:inline-block"></span>
            <span>${escapeHtml(it.label)}</span>
          </span>`
      )
      .join("");
  }

  function renderMapSelection() {
    const box = document.getElementById("map-selection");
    if (!box) return;
    if (!state.selectedSlug) {
      box.innerHTML = `
        <h3 class="font-display" style="margin:0 0 6px;font-size:1.25rem">Selected district</h3>
        <p class="text-muted" style="margin:0;font-size:13px">No district selected. Click any of the 30 district polygons on the map to inspect forest baseline metrics and open its Spotlight.</p>
      `;
      return;
    }
    const d = state.bySlug.get(state.selectedSlug);
    if (!d) return;
    const appMeta = state.data?.metadata || {};
    const isStatewide = appMeta.forest_data_status === "statewide";
    const isSynthGbif = Boolean(appMeta.gbif_is_synthetic);
    const meta = getDistrictMeta(d.district_slug);
    const f = getForestSummary(d);
    const yr = getAnnualLossEntry(d, state.lossYear);

    const statusBadge = d.forest_available
      ? `<span class="badge-pill accent">${isStatewide ? "Hansen Verified" : "Forest Pilot Real"}</span>`
      : `<span class="badge-pill amber">Forest Pending</span>`;
    const gbifBadge = isSynthGbif
      ? (d.gbif.eligible_occurrence_records > 0 ? `<span class="badge-pill">GBIF Demo &gt; 0</span>` : `<span class="badge-pill">0 GBIF Fixture</span>`)
      : `<span class="badge-pill">GBIF Verified</span>`;

    box.innerHTML = `
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;flex-wrap:wrap">
        <div>
          <div class="text-muted" style="font-size:11.5px;font-weight:600">${escapeHtml(d.district_id)} · ${escapeHtml(meta.zone)}</div>
          <h3 class="font-display" style="margin:2px 0 0;font-size:1.45rem">${escapeHtml(getDistrictName(d))}</h3>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">${statusBadge}${gbifBadge}</div>
      </div>

      <p class="text-muted" style="margin:8px 0 0;font-size:12.5px;line-height:1.5">${escapeHtml(meta.note)}</p>

      <div class="mini-stats-2">
        <div class="mini-stat">
          <div class="mini-stat-label">Canopy (&gt;=${state.threshold}%)</div>
          <div class="mini-stat-val tnum">${f ? fmtNum(f.baseline_canopy_percent_of_mapped_land, 2, "%") : L("pendingWord")}</div>
          <div class="text-muted" style="font-size:11px">${f ? fmtNum(f.baseline_canopy_area_ha, 0, " ha") : "Raster not processed"}</div>
        </div>
        <div class="mini-stat">
          <div class="mini-stat-label">2001–25 Loss</div>
          <div class="mini-stat-val tnum ${f ? "text-clay" : ""}">${f ? fmtNum(f.cumulative_loss_area_ha_2001_2025, 0, " ha") : L("pendingWord")}</div>
          <div class="text-muted" style="font-size:11px">${f && yr ? `${state.lossYear}: ${fmtNum(yr.annual_loss_area_ha, 1, " ha")}` : "25-yr array pending"}</div>
        </div>
        <div class="mini-stat">
          <div class="mini-stat-label">${isSynthGbif ? "GBIF Eligible (Demo)" : "GBIF Eligible"}</div>
          <div class="mini-stat-val tnum">${fmtNum(d.gbif.eligible_occurrence_records)}</div>
          <div class="text-muted" style="font-size:11px">${fmtNum(d.gbif.total_assigned_records)} assigned</div>
        </div>
        <div class="mini-stat">
          <div class="mini-stat-label">${isSynthGbif ? "Unique Species (Demo)" : "Unique Species"}</div>
          <div class="mini-stat-val tnum">${fmtNum(d.gbif.unique_species_count)}</div>
          <div class="text-muted" style="font-size:11px">${fmtNum(d.gbif.unique_dataset_count)} datasets</div>
        </div>
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
        <button type="button" class="btn-primary" id="sel-spotlight-btn">${escapeHtml(L("openSpotlight"))}</button>
        <a href="#detail" class="btn-secondary" style="text-decoration:none">${escapeHtml(L("profileBtn"))}</a>
        <button type="button" id="map-clear" class="tool-btn" style="height:36px" title="Clear district selection">${escapeHtml(L("clearBtn"))}</button>
      </div>
    `;

    document.getElementById("sel-spotlight-btn")?.addEventListener("click", () => {
      Snd.open();
      openSpotlight();
    });
    document.getElementById("map-clear")?.addEventListener("click", () => {
      Snd.click();
      selectDistrict(null);
    });
  }

  /* -------------------- Overview & Active Bar -------------------- */
  function renderOverview(animate = false) {
    const meta = state.data.metadata;
    const qc = state.data.gbif_quality_control;
    const pilot = computePilotTotals(state.threshold);

    const kDist = document.getElementById("kpi-districts");
    const kDistMeta = document.getElementById("kpi-districts-meta");
    const kCovLbl = document.getElementById("kpi-cover-label");
    const kCov = document.getElementById("kpi-cover");
    const kCovMeta = document.getElementById("kpi-cover-meta");
    const kHa = document.getElementById("kpi-forestha");
    const kLoss = document.getElementById("kpi-loss");
    const kLossMeta = document.getElementById("kpi-loss-meta");
    const kRec = document.getElementById("kpi-records");
    const kRecMeta = document.getElementById("kpi-records-meta");
    const kSpp = document.getElementById("kpi-species");
    const kSppMeta = document.getElementById("kpi-species-meta");

    let totalSppMax = 0;
    for (const d of state.data.districts) totalSppMax += Number(d.gbif.unique_species_count || 0);

    if (animate) {
      animateNumber(kDist, meta.district_count, 0, "");
      animateNumber(kCov, pilot.canopyPct, 1, "%");
      animateNumber(kHa, pilot.canopyHa, 0, " ha");
      animateNumber(kLoss, pilot.lossHa, 0, " ha");
      animateNumber(kRec, qc.counts.analysis_eligible_records, 0, "");
      animateNumber(kSpp, totalSppMax, 0, "");
    } else {
      if (kDist) kDist.textContent = fmtNum(meta.district_count);
      if (kCov) kCov.textContent = fmtNum(pilot.canopyPct, 1, "%");
      if (kHa) kHa.textContent = fmtNum(pilot.canopyHa, 0, " ha");
      if (kLoss) kLoss.textContent = fmtNum(pilot.lossHa, 0, " ha");
      if (kRec) kRec.textContent = fmtNum(qc.counts.analysis_eligible_records);
      if (kSpp) kSpp.textContent = fmtNum(totalSppMax);
    }

    const isStatewide = meta.forest_data_status === "statewide";
    const isSynthGbif = Boolean(meta.gbif_is_synthetic);

    if (kDistMeta) {
      kDistMeta.textContent = isStatewide
        ? `${fmtNum(meta.forest_districts_available)}/${fmtNum(meta.district_count)} processed · GFC v1.13`
        : `${fmtNum(meta.forest_districts_available)} forest pilot · ${fmtNum(meta.forest_districts_pending)} pending`;
    }
    if (kCovLbl) kCovLbl.textContent = `${isStatewide ? "Statewide" : "Pilot"} canopy (>=${state.threshold}%)`;
    if (kCovMeta) {
      kCovMeta.textContent = isStatewide
        ? `30-district sum (${fmtNum(pilot.landHa, 0, " ha")} mapped land)`
        : `Anugul + Puri (${fmtNum(pilot.landHa, 0, " ha")} mapped land)`;
    }
    if (kLossMeta) {
      kLossMeta.textContent = isStatewide
        ? `${fmtNum(pilot.lossPctCanopy, 2, "%")} of 30-district baseline canopy`
        : `${fmtNum(pilot.lossPctCanopy, 2, "%")} of pilot baseline · Not statewide`;
    }
    if (kRecMeta) kRecMeta.textContent = `${fmtNum(qc.counts.records_retrieved)} retrieved · ${fmtNum(qc.counts.excluded_from_analysis_records)} excluded`;
    if (kSppMeta) {
      kSppMeta.textContent = isSynthGbif
        ? `Sum across ${fmtNum(meta.gbif_nonzero_districts)} demo districts (may overlap)`
        : `Sum across ${fmtNum(meta.gbif_nonzero_districts)} districts (overlaps across borders)`;
    }

    const sub = document.getElementById("brand-status-sub");
    if (sub) {
      sub.textContent = `${fmtNum(meta.district_count)} districts · ${isStatewide ? "Statewide 30/30" : `${fmtNum(meta.forest_districts_available)}/${fmtNum(meta.district_count)} pilot`} · ${isSynthGbif ? "Demo GBIF" : "Verified GBIF"}`;
    }
    const pillForest = document.getElementById("pill-forest-status");
    if (pillForest) {
      const fLabel = isStatewide
        ? `Forest: Statewide (${fmtNum(meta.district_count)}/${fmtNum(meta.district_count)} Hansen v1.13)`
        : `Forest: ${fmtNum(meta.forest_districts_available)}/${fmtNum(meta.district_count)} Pilot Real (Anugul, Puri)`;
      pillForest.innerHTML = `<span class="status-dot soft-pulse" aria-hidden="true"></span><span>${escapeHtml(fLabel)}</span>`;
    }
    const pillGbif = document.getElementById("pill-gbif-status");
    if (pillGbif) {
      pillGbif.className = isSynthGbif ? "badge-pill amber" : "badge-pill accent";
      const gLabel = isSynthGbif
        ? `GBIF: Synthetic Demo (${fmtNum(qc.counts.records_retrieved)}-record fixture)`
        : `GBIF: Verified DwC-A (${fmtNum(qc.counts.analysis_eligible_records)} eligible)`;
      pillGbif.innerHTML = `<span class="status-dot ${isSynthGbif ? "pending " : ""}soft-pulse" aria-hidden="true"></span><span>${escapeHtml(gLabel)}</span>`;
    }
    const rankSub = document.getElementById("canopy-rank-sub");
    if (rankSub) {
      rankSub.textContent = isStatewide
        ? `All ${fmtNum(meta.forest_districts_available)} processed districts ranked cleanly`
        : `${fmtNum(meta.forest_districts_available)} real pilot districts ranked · ${fmtNum(meta.forest_districts_pending)} pending listed cleanly`;
    }
    const lossSub = document.getElementById("loss-chart-sub");
    if (lossSub) {
      lossSub.textContent = isStatewide
        ? "Selected district (right axis) vs 30-district sum (left axis) · dashed line marks 2010–11 GFC v1.13 break"
        : "Selected district vs Anugul+Puri pilot sum · dashed line marks 2010–11 GFC v1.13 break";
    }
    const provCallout = document.getElementById("map-provenance-callout");
    if (provCallout) {
      provCallout.innerHTML = isStatewide && !isSynthGbif
        ? `<strong>Scientific Honesty Guardrail:</strong> All ${fmtNum(meta.district_count)} districts use clipped Hansen GFC v1.13 rasters (<code class="font-mono">datamask == 1</code> mapped-land denominator; summed cleanly across polygons). GBIF counts come from verified DwC-A <code class="font-mono">0027038-261118162104854</code> (presence-only, 2000–2025, valid ≤1,000 m or unreported uncertainty disclosed, strongly shaped by observer effort).`
        : `<strong>Scientific Honesty Guardrail:</strong> Hatched districts represent genuinely unprocessed rasters (<strong>${fmtNum(meta.forest_districts_pending)}/${fmtNum(meta.district_count)} pending</strong>), never zero forest. Statewide totals remain disabled until all ${fmtNum(meta.district_count)} districts are processed. GBIF occurrence counts reflect the <strong>${isSynthGbif ? `${fmtNum(qc.counts.records_retrieved)}-record offline synthetic fixture` : "verified occurrence extract"}</strong>.`;
    }
    const synthBanner = document.getElementById("synthetic-gbif-banner");
    if (synthBanner) {
      synthBanner.hidden = false;
      if (!isSynthGbif) {
        synthBanner.className = "callout-warn";
        synthBanner.innerHTML = `<strong>GBIF Presence-Only &amp; Sampling Effort Caveat:</strong> Counts below (<strong>${fmtNum(qc.counts.analysis_eligible_records)} eligible of ${fmtNum(qc.counts.records_retrieved)} raw records across ${fmtNum(meta.gbif_nonzero_districts)} districts</strong>) reflect QC-filtered presence observations (2000–2025, valid ≤1,000 m or unreported uncertainty retained with disclosure — 96.6% unreported), where EOD – eBird Observation Dataset contributes >90% of raw records. Higher counts reflect denser road, coast, and observer sampling.`;
      }
    }

    const bioBanner = document.getElementById("bio-banner-counts");
    if (bioBanner) {
      bioBanner.textContent = `${fmtNum(qc.counts.analysis_eligible_records)} eligible of ${fmtNum(qc.counts.records_retrieved)} retrieved records across ${fmtNum(meta.gbif_nonzero_districts)} districts`;
    }
  }

  function renderActiveBar() {
    const bar = document.getElementById("active-district-bar");
    if (!state.selectedSlug) {
      if (bar) bar.classList.add("bar-hidden");
      return;
    }
    const d = state.bySlug.get(state.selectedSlug);
    if (!d) return;
    const isStatewide = state.data?.metadata?.forest_data_status === "statewide";
    if (bar) bar.classList.toggle("bar-hidden", window.scrollY < 320);
    const meta = getDistrictMeta(d.district_slug);
    const f = getForestSummary(d);
    const dot = document.getElementById("bar-dot");
    if (dot) dot.className = "status-dot" + (d.forest_available ? "" : " pending");
    document.getElementById("bar-name").textContent = getDistrictName(d);
    document.getElementById("bar-meta").textContent = `${d.district_id} · ${meta.zone} · ${d.forest_available ? (isStatewide ? "Hansen Verified" : "Forest Pilot Real") : "Forest Pending"}`;
    document.getElementById("bar-cover").textContent = f ? fmtNum(f.baseline_canopy_percent_of_mapped_land, 2, "%") : L("pendingWord");
    document.getElementById("bar-loss").textContent = f ? fmtNum(f.cumulative_loss_area_ha_2001_2025, 0, " ha") : L("pendingWord");
    document.getElementById("bar-gbif").textContent = `${fmtNum(d.gbif.eligible_occurrence_records)} (${fmtNum(d.gbif.unique_species_count)} spp.)`;
  }

  function populateDistrictSelects() {
    const isStatewide = state.data?.metadata?.forest_data_status === "statewide";
    const opts = state.data.districts
      .map((d) => {
        const tag = isStatewide ? (d.forest_available ? `${d.district_id}` : "Pending") : (d.forest_available ? "Pilot" : "Pending");
        return `<option value="${escapeHtml(d.district_slug)}">${escapeHtml(getDistrictName(d))} (${tag} · ${fmtNum(d.gbif.eligible_occurrence_records)} GBIF)</option>`;
      })
      .join("");
    const jump = document.getElementById("quick-district-jump");
    if (jump) {
      jump.innerHTML = `<option value="">All 30 districts (Statewide overview)</option>${opts}`;
      jump.value = state.selectedSlug || "";
    }
    ["compare-a", "compare-b"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = opts;
    });
    const ca = document.getElementById("compare-a");
    if (ca) ca.value = state.compareA;
    const cb = document.getElementById("compare-b");
    if (cb) cb.value = state.compareB;
  }

  /* -------------------- #forest Section -------------------- */
  function renderForestSection() {
    const meta = state.data?.metadata || {};
    const isStatewide = meta.forest_data_status === "statewide";
    const p30 = computePilotTotals(30);
    const p10 = computePilotTotals(10);
    const pActive = state.threshold === 10 ? p10 : p30;
    const scopeWord = isStatewide ? "Statewide" : "Pilot";
    const cards = document.getElementById("forest-threshold-cards");
    if (cards) {
      cards.innerHTML = `
        <article class="surface-card card-pad">
          <div class="kpi-label">${scopeWord} Canopy &gt;=30% (Primary)</div>
          <div class="kpi-value tnum">${fmtNum(p30.canopyPct, 2, "%")}</div>
          <div class="text-muted" style="font-size:12px">${isStatewide ? `${fmtNum(p30.canopyHa, 1, " ha")} across all 30 districts` : `${fmtNum(p30.canopyHa, 1, " ha")} across Anugul &amp; Puri · 28 pending`}</div>
        </article>
        <article class="surface-card card-pad">
          <div class="kpi-label">${scopeWord} Canopy &gt;=10% (Sensitivity)</div>
          <div class="kpi-value tnum">${fmtNum(p10.canopyPct, 2, "%")}</div>
          <div class="text-muted" style="font-size:12px">${fmtNum(p10.canopyHa, 1, " ha")} open + dense tree cover</div>
        </article>
        <article class="surface-card card-pad">
          <div class="kpi-label">${scopeWord} Peak Loss Year (&gt;=${state.threshold}%)</div>
          <div class="kpi-value tnum text-clay">${pActive.peakYear ? toDisplayDigits(pActive.peakYear) : "—"}</div>
          <div class="text-muted" style="font-size:12px">${pActive.peakHa !== null ? fmtNum(pActive.peakHa, 1, " ha") : "—"} ${isStatewide ? "combined 30-district loss" : "combined Anugul + Puri loss"}</div>
        </article>
      `;
    }

    const badge = document.getElementById("canopy-thr-badge");
    if (badge) badge.textContent = `>=${state.threshold}%`;

    renderCanopyRanking();
    renderLossChart();
    renderCompare();
  }

  function renderCanopyRanking() {
    const host = document.getElementById("canopy-list");
    if (!host) return;
    const available = [];
    const pending = [];
    for (const d of state.data.districts) {
      const f = getForestSummary(d);
      if (f) available.push({ d, f });
      else pending.push({ d });
    }
    available.sort((a, b) => b.f.baseline_canopy_percent_of_mapped_land - a.f.baseline_canopy_percent_of_mapped_land);
    const maxPct = Math.max(35, ...available.map((x) => Number(x.f.baseline_canopy_percent_of_mapped_land || 0)));

    const rows = [
      ...available.map(({ d, f }) => {
        const pct = Number(f.baseline_canopy_percent_of_mapped_land || 0);
        const w = Math.max(3, (pct / maxPct) * 100);
        const active = d.district_slug === state.selectedSlug ? " active" : "";
        return `
          <div class="bar-row${active}" data-select-slug="${escapeHtml(d.district_slug)}" role="button" tabindex="0">
            <span style="font-weight:600;font-size:12.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(getDistrictName(d))}</span>
            <div class="bar-track"><div class="bar-fill" style="width:${w.toFixed(1)}%"></div></div>
            <span class="tnum" style="text-align:right;font-weight:600;font-size:12px">${fmtNum(pct, 2, "%")}</span>
          </div>
        `;
      }),
      ...pending.map(({ d }) => {
        const active = d.district_slug === state.selectedSlug ? " active" : "";
        return `
          <div class="bar-row${active}" data-select-slug="${escapeHtml(d.district_slug)}" role="button" tabindex="0">
            <span class="text-muted" style="font-size:12.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(getDistrictName(d))}</span>
            <div class="bar-track pending"></div>
            <span class="text-muted" style="text-align:right;font-size:11px">Pending</span>
          </div>
        `;
      }),
    ];
    host.innerHTML = rows.join("");
    host.querySelectorAll("[data-select-slug]").forEach((el) => {
      el.addEventListener("click", () => {
        Snd.select();
        selectDistrict(el.getAttribute("data-select-slug"));
      });
    });
  }

  function renderLossChart() {
    const host = document.getElementById("loss-chart");
    if (!host) return;
    const d = state.selectedSlug ? state.bySlug.get(state.selectedSlug) : null;
    const pilot = computePilotTotals(state.threshold);
    const startYear = state.lossRange === "recent" ? 2015 : 2001;
    const years = [];
    for (let y = startYear; y <= 2025; y++) years.push(y);

    const pilotSeries = years.map((y) => ({ y, v: pilot.yearMap.get(y) || 0 }));
    const distArr = d && d.forest_available ? getForestAnnual(d, state.threshold) : [];
    const distMap = new Map(distArr.map((r) => [Number(r.year), Number(r.annual_loss_area_ha || 0)]));
    const distSeries = d && d.forest_available ? years.map((y) => ({ y, v: distMap.get(y) || 0 })) : null;

    const maxPilot = Math.max(10, ...pilotSeries.map((p) => p.v)) * 1.12;
    const maxDist = distSeries ? Math.max(1, ...distSeries.map((p) => p.v)) * 1.14 : null;

    const W = 620, H = 264, pl = 50, pr = distSeries ? 48 : 18, pt = 22, pb = 34;
    const pw = W - pl - pr, ph = H - pt - pb;
    const xFor = (i) => pl + (years.length > 1 ? (i / (years.length - 1)) * pw : pw / 2);
    const yLeft = (v) => pt + ph - (v / maxPilot) * ph;
    const yRight = (v) => pt + ph - (v / maxDist) * ph;

    const linePathLeft = (arr) =>
      arr.map((p, i) => `${i === 0 ? "M" : "L"}${xFor(i).toFixed(1)},${yLeft(p.v).toFixed(1)}`).join(" ");
    const linePathRight = (arr) =>
      arr.map((p, i) => `${i === 0 ? "M" : "L"}${xFor(i).toFixed(1)},${yRight(p.v).toFixed(1)}`).join(" ");

    const areaPath =
      linePathLeft(pilotSeries) + ` L${xFor(years.length - 1).toFixed(1)},${(pt + ph).toFixed(1)} L${xFor(0).toFixed(1)},${(pt + ph).toFixed(1)} Z`;

    /* 3-year moving average on left-axis Pilot series */
    const maSeries = pilotSeries.map((p, i) => {
      const slice = pilotSeries.slice(Math.max(0, i - 2), i + 1);
      const avg = slice.reduce((acc, s) => acc + s.v, 0) / slice.length;
      return { y: p.y, v: avg };
    });

    const gridTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => {
      const valL = t * maxPilot;
      const y = yLeft(valL);
      const rightTick = distSeries
        ? `<text x="${W - pr + 7}" y="${(y + 3).toFixed(1)}" text-anchor="start" fill="var(--amber)" font-size="10">${toDisplayDigits((t * maxDist).toFixed(maxDist < 10 ? 1 : 0))}</text>`
        : "";
      return `<line x1="${pl}" y1="${y.toFixed(1)}" x2="${W - pr}" y2="${y.toFixed(1)}" stroke="var(--grid)" stroke-width="1"/>
              <text x="${pl - 7}" y="${(y + 3).toFixed(1)}" text-anchor="end" fill="var(--muted)" font-size="10">${toDisplayDigits(Math.round(valL))}</text>
              ${rightTick}`;
    });

    let breakSvg = "";
    const idx2010 = years.indexOf(2010);
    if (idx2010 >= 0 && idx2010 < years.length - 1) {
      const bx = (xFor(idx2010) + xFor(idx2010 + 1)) / 2;
      breakSvg = `
        <line x1="${bx.toFixed(1)}" y1="${pt}" x2="${bx.toFixed(1)}" y2="${pt + ph}" stroke="var(--amber)" stroke-width="1.2" stroke-dasharray="4 4"/>
        <text x="${(bx + 4).toFixed(1)}" y="${pt + 10}" fill="var(--amber-text)" font-size="9.5" font-weight="600">2010–11 GFC v1.13 break</text>
      `;
    }

    const xTicks = years
      .map((y, i) => (y % 5 === 0 || y === startYear ? `<text x="${xFor(i).toFixed(1)}" y="${H - 10}" text-anchor="middle" fill="var(--muted)" font-size="10">${toDisplayDigits(y)}</text>` : ""))
      .join("");

    const isStatewide = state.data?.metadata?.forest_data_status === "statewide";
    const totalLbl = isStatewide ? L("statewideTotalWord") : L("pilotTotalWord");
    const totalShortLbl = isStatewide ? "Statewide Sum" : "Pilot Total";
    const scopeDesc = isStatewide ? "verified 30-district aggregate" : "verified Anugul + Puri pilot aggregate";

    const distNotice = !d
      ? `<div class="text-muted" style="font-size:11.5px;margin-bottom:6px">No district selected — showing ${scopeDesc} (${fmtNum(pilot.lossHa, 1, " ha")}).</div>`
      : !d.forest_available
      ? `<div class="text-muted" style="font-size:11.5px;margin-bottom:6px">Note: <strong>${escapeHtml(getDistrictName(d))}</strong> forest raster is pending — showing ${scopeDesc} (${fmtNum(pilot.lossHa, 1, " ha")}).</div>`
      : `<div style="display:flex;gap:14px;flex-wrap:wrap;font-size:11.5px;margin-bottom:6px">
          <span><span style="display:inline-block;width:10px;height:3px;background:var(--accent);vertical-align:middle;margin-right:5px"></span>${escapeHtml(totalLbl)}</span>
          <span><span style="display:inline-block;width:10px;height:3px;background:var(--amber);vertical-align:middle;margin-right:5px"></span>${escapeHtml(getDistrictName(d))} (right axis)</span>
          ${state.showMa ? `<span><span style="display:inline-block;width:10px;height:3px;border-top:2px dashed var(--ink);vertical-align:middle;margin-right:5px;opacity:0.55"></span>${escapeHtml(L("threeYrAvg"))}</span>` : ""}
        </div>`;

    host.innerHTML = `
      ${distNotice}
      <svg id="loss-chart-svg" viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block" role="img" aria-label="Dual-axis annual tree cover loss chart">
        <defs><linearGradient id="lossGradFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--accent)" stop-opacity="0.24"/><stop offset="100%" stop-color="var(--accent)" stop-opacity="0.02"/></linearGradient></defs>
        ${gridTicks.join("")}
        ${breakSvg}
        <path d="${areaPath}" fill="url(#lossGradFill)"></path>
        <path id="loss-main-path" d="${linePathLeft(pilotSeries)}" fill="none" stroke="var(--accent)" stroke-width="2.2" class="draw-line"></path>
        ${state.showMa ? `<path d="${linePathLeft(maSeries)}" fill="none" stroke="var(--ink)" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="4 4"></path>` : ""}
        ${distSeries ? `<path d="${linePathRight(distSeries)}" fill="none" stroke="var(--amber)" stroke-width="2.3"></path>` : ""}
        ${xTicks}
        <g id="loss-hover-g" opacity="0" pointer-events="none">
          <line id="loss-crosshair" x1="0" y1="${pt}" x2="0" y2="${pt + ph}" stroke="var(--ink)" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="3 3"></line>
          <circle id="loss-dotA" r="4.2" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.8"></circle>
          ${distSeries ? `<circle id="loss-dotB" r="4.2" fill="var(--amber)" stroke="var(--surface)" stroke-width="1.8"></circle>` : ""}
        </g>
        <rect id="loss-hover-zone" x="${pl}" y="${pt}" width="${pw}" height="${ph}" fill="transparent" style="cursor:crosshair"></rect>
      </svg>
      <div id="loss-hover-tip" class="map-tooltip" hidden></div>
    `;

    const mainPath = document.getElementById("loss-main-path");
    if (!prefersReduced && mainPath && mainPath.getTotalLength) {
      mainPath.style.setProperty("--dash", mainPath.getTotalLength().toFixed(1) + "px");
    }

    const zone = document.getElementById("loss-hover-zone");
    const hoverG = document.getElementById("loss-hover-g");
    const cross = document.getElementById("loss-crosshair");
    const dotA = document.getElementById("loss-dotA");
    const dotB = document.getElementById("loss-dotB");
    const tip = document.getElementById("loss-hover-tip");
    const svgEl = document.getElementById("loss-chart-svg");

    if (zone && hoverG && cross && dotA && tip && svgEl) {
      const showAt = (clientX) => {
        const box = svgEl.getBoundingClientRect();
        const relX = ((clientX - box.left) / Math.max(1, box.width)) * W;
        const idx = Math.max(0, Math.min(years.length - 1, Math.round(((relX - pl) / pw) * (years.length - 1))));
        const cx = xFor(idx);
        const yr = years[idx];
        const pVal = pilotSeries[idx].v;
        const maVal = maSeries[idx].v;
        const dVal = distSeries ? distSeries[idx].v : null;

        hoverG.setAttribute("opacity", "1");
        cross.setAttribute("x1", cx.toFixed(1));
        cross.setAttribute("x2", cx.toFixed(1));
        dotA.setAttribute("cx", cx.toFixed(1));
        dotA.setAttribute("cy", yLeft(pVal).toFixed(1));
        if (dotB && dVal !== null) {
          dotB.setAttribute("cx", cx.toFixed(1));
          dotB.setAttribute("cy", yRight(dVal).toFixed(1));
        }

        tip.innerHTML = `<strong>${toDisplayDigits(yr)}</strong><br/>${escapeHtml(totalShortLbl)}: ${fmtNum(pVal, 1, " ha")}${state.showMa ? `<br/><span style="opacity:0.8">3-yr avg: ${fmtNum(maVal, 1, " ha")}</span>` : ""}${dVal !== null ? `<br/><span style="color:var(--amber)">${escapeHtml(getDistrictName(d))}: <strong>${fmtNum(dVal, 1, " ha")}</strong></span>` : ""}`;
        tip.hidden = false;
        const hostBox = host.getBoundingClientRect();
        const pxX = (cx / W) * hostBox.width;
        const tipW = tip.offsetWidth || 180;
        const left = pxX + 14 + tipW > hostBox.width ? Math.max(8, pxX - tipW - 14) : pxX + 14;
        tip.style.left = `${left}px`;
        tip.style.top = `24px`;
      };
      const hide = () => {
        hoverG.setAttribute("opacity", "0");
        tip.hidden = true;
      };
      zone.addEventListener("mousemove", (ev) => showAt(ev.clientX));
      zone.addEventListener("touchmove", (ev) => { if (ev.touches[0]) showAt(ev.touches[0].clientX); }, { passive: true });
      zone.addEventListener("mouseleave", hide);
      zone.addEventListener("touchend", hide);
    }
  }

  function renderCompare() {
    const host = document.getElementById("compare-chart");
    if (!host) return;
    const da = state.bySlug.get(state.compareA);
    const db = state.bySlug.get(state.compareB);
    if (!da || !db) return;

    const fa = getForestSummary(da);
    const fb = getForestSummary(db);

    const isSynthGbif = Boolean(state.data?.metadata?.gbif_is_synthetic);
    const metrics = [
      {
        label: `Canopy (>=${state.threshold}%) (%)`,
        va: fa ? Number(fa.baseline_canopy_percent_of_mapped_land) : null,
        vb: fb ? Number(fb.baseline_canopy_percent_of_mapped_land) : null,
        fmt: (v) => (v === null ? L("pendingWord") : fmtNum(v, 2, "%")),
      },
      {
        label: `Canopy (>=${state.threshold}%) (ha)`,
        va: fa ? Number(fa.baseline_canopy_area_ha) : null,
        vb: fb ? Number(fb.baseline_canopy_area_ha) : null,
        fmt: (v) => (v === null ? L("pendingWord") : fmtNum(v, 0, " ha")),
      },
      {
        label: "Cumulative loss 2001–25 (ha)",
        va: fa ? Number(fa.cumulative_loss_area_ha_2001_2025) : null,
        vb: fb ? Number(fb.cumulative_loss_area_ha_2001_2025) : null,
        fmt: (v) => (v === null ? L("pendingWord") : fmtNum(v, 1, " ha")),
      },
      {
        label: "2001–25 Loss (% forest)",
        va: fa ? Number(fa.cumulative_loss_percent_of_baseline_canopy) : null,
        vb: fb ? Number(fb.cumulative_loss_percent_of_baseline_canopy) : null,
        fmt: (v) => (v === null ? L("pendingWord") : fmtNum(v, 2, "%")),
      },
      {
        label: isSynthGbif ? "GBIF Eligible (Demo)" : "GBIF Eligible Records",
        va: Number(da.gbif.eligible_occurrence_records || 0),
        vb: Number(db.gbif.eligible_occurrence_records || 0),
        fmt: (v) => fmtNum(v),
      },
      {
        label: isSynthGbif ? "Unique Species (Demo)" : "Unique Species (speciesKey)",
        va: Number(da.gbif.unique_species_count || 0),
        vb: Number(db.gbif.unique_species_count || 0),
        fmt: (v) => fmtNum(v),
      },
    ];

    host.innerHTML = `
      <div style="display:flex;gap:14px;font-size:12px;margin-bottom:10px">
        <span><span style="display:inline-block;width:10px;height:10px;border-radius:3px;background:var(--accent);margin-right:5px"></span><strong>A:</strong> ${escapeHtml(getDistrictName(da))}</span>
        <span><span style="display:inline-block;width:10px;height:10px;border-radius:3px;background:var(--amber);margin-right:5px"></span><strong>B:</strong> ${escapeHtml(getDistrictName(db))}</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:12px">
        ${metrics
          .map((m) => {
            const pairMax = Math.max(m.va ?? 0, m.vb ?? 0, 0.001);
            const wa = m.va === null ? 0 : Math.min(100, (m.va / pairMax) * 100);
            const wb = m.vb === null ? 0 : Math.min(100, (m.vb / pairMax) * 100);
            return `
              <div>
                <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px">
                  <span style="font-weight:500">${escapeHtml(m.label)}</span>
                  <span class="tnum text-muted">${m.fmt(m.va)} vs ${m.fmt(m.vb)}</span>
                </div>
                <div style="display:flex;flex-direction:column;gap:4px">
                  <div class="bar-track ${m.va === null ? "pending" : ""}"><div class="bar-fill" style="width:${wa.toFixed(1)}%"></div></div>
                  <div class="bar-track ${m.vb === null ? "pending" : ""}"><div class="bar-fill" style="width:${wb.toFixed(1)}%;background:var(--amber)"></div></div>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  /* -------------------- #biodiversity Section -------------------- */
  function renderBioSection() {
    renderRichnessList();
    renderTaxonomicStacked();
    renderQcFunnel();
    renderScatterPlot();
    renderQualityList();
    renderSpeciesGallery();
  }

  function renderRichnessList() {
    const host = document.getElementById("richness-list");
    const q = (document.getElementById("richness-search")?.value || "").trim().toLowerCase();
    if (!host) return;
    const list = state.data.districts
      .filter((d) => {
        if (!q) return true;
        const m = getDistrictMeta(d.district_slug);
        return d.district.toLowerCase().includes(q) || m.zone.toLowerCase().includes(q) || m.or.includes(q);
      })
      .slice()
      .sort((a, b) => b.gbif.eligible_occurrence_records - a.gbif.eligible_occurrence_records || a.district.localeCompare(b.district));

    const maxRec = Math.max(4, ...state.data.districts.map((x) => Number(x.gbif.eligible_occurrence_records || 0)));
    host.innerHTML = list
      .map((d) => {
        const cnt = Number(d.gbif.eligible_occurrence_records || 0);
        const spp = Number(d.gbif.unique_species_count || 0);
        const w = cnt > 0 ? Math.max(8, (cnt / maxRec) * 100) : 0;
        const active = d.district_slug === state.selectedSlug ? " active" : "";
        return `
          <div class="bar-row${active}" data-bio-slug="${escapeHtml(d.district_slug)}" role="button" tabindex="0">
            <span style="font-size:12.5px;font-weight:${cnt > 0 ? "600" : "400"};overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(getDistrictName(d))}</span>
            <div class="bar-track ${cnt === 0 ? "pending" : ""}">
              <div class="bar-fill" style="width:${w.toFixed(1)}%;background:var(--teal)"></div>
            </div>
            <span class="tnum" style="text-align:right;font-size:11.5px;color:${cnt > 0 ? "var(--ink)" : "var(--muted)"}">${cnt > 0 ? `${fmtNum(cnt)} / ${fmtNum(spp)} sp` : "0 rec"}</span>
          </div>
        `;
      })
      .join("");
    host.querySelectorAll("[data-bio-slug]").forEach((el) => {
      el.addEventListener("click", () => {
        Snd.select();
        selectDistrict(el.getAttribute("data-bio-slug"));
      });
    });
  }

  function renderTaxonomicStacked() {
    const bar = document.getElementById("taxonomy-stacked");
    const leg = document.getElementById("taxonomy-legend");
    const readout = document.getElementById("taxa-hover-readout");
    if (!bar || !leg) return;

    const totals = TAXON_PALETTE.map((t) => {
      let sum = 0;
      for (const d of state.data.districts) sum += Number(d.gbif[t.key] || 0);
      return { ...t, count: sum };
    }).filter((t) => t.count > 0);

    const grand = totals.reduce((a, b) => a + b.count, 0) || 1;
    bar.innerHTML = `
      <div style="display:flex;height:26px;border-radius:9px;overflow:hidden;border:1px solid var(--line)">
        ${totals
          .map((t) => {
            const pct = (100 * t.count) / grand;
            return `<div class="taxa-seg" data-taxa="${escapeHtml(t.label)}" data-count="${t.count}" data-pct="${pct.toFixed(1)}" style="width:${pct.toFixed(2)}%;background:${t.color};cursor:pointer;transition:opacity 0.18s ease" title="${t.label}: ${t.count} (${pct.toFixed(1)}%)"></div>`;
          })
          .join("")}
      </div>
    `;
    leg.innerHTML = totals
      .map(
        (t) =>
          `<span class="taxa-item" data-taxa="${escapeHtml(t.label)}" data-count="${t.count}" data-pct="${((100 * t.count) / grand).toFixed(1)}" style="display:inline-flex;align-items:center;gap:5px;padding:3px 6px;border-radius:6px;cursor:pointer;transition:opacity 0.18s ease,background-color 0.15s ease">
            <span style="width:10px;height:10px;border-radius:3px;background:${t.color}"></span>
            <span>${escapeHtml(t.label)}: <strong class="tnum">${fmtNum(t.count)}</strong></span>
          </span>`
      )
      .join("");

    const highlight = (taxaLabel, count, pct) => {
      document.querySelectorAll(".taxa-seg, .taxa-item").forEach((node) => {
        node.style.opacity = !taxaLabel || node.getAttribute("data-taxa") === taxaLabel ? "1" : "0.32";
      });
      if (readout) {
        readout.innerHTML = taxaLabel
          ? `<strong>${escapeHtml(taxaLabel)}</strong>: ${fmtNum(count)} eligible records (${toDisplayDigits(pct)}%)`
          : "Hover a segment or label to inspect count";
      }
    };

    bar.querySelectorAll(".taxa-seg").forEach((seg) => {
      seg.addEventListener("mouseenter", () => highlight(seg.getAttribute("data-taxa"), seg.getAttribute("data-count"), seg.getAttribute("data-pct")));
      seg.addEventListener("mouseleave", () => highlight(null));
    });
    leg.querySelectorAll(".taxa-item").forEach((item) => {
      item.addEventListener("mouseenter", () => highlight(item.getAttribute("data-taxa"), item.getAttribute("data-count"), item.getAttribute("data-pct")));
      item.addEventListener("mouseleave", () => highlight(null));
    });
  }

  function renderQcFunnel() {
    const host = document.getElementById("qc-funnel-chart");
    const pill = document.getElementById("qc-summary-pill");
    if (!host) return;
    const c = state.data.gbif_quality_control.counts;
    if (pill) pill.textContent = `${fmtNum(c.analysis_eligible_records)} eligible / ${fmtNum(c.excluded_from_analysis_records)} excluded`;

    const stages = [
      { label: "Retrieved raw", val: c.records_retrieved, color: "var(--muted)" },
      { label: "Valid coordinates", val: c.valid_coordinates_records, color: "var(--teal)" },
      { label: "Assigned to district", val: c.assigned_to_district_records, color: "var(--amber)" },
      { label: "Analysis eligible", val: c.analysis_eligible_records, color: "var(--accent)" },
    ];
    const maxV = Math.max(1, c.records_retrieved);
    host.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:8px">
        ${stages
          .map(
            (s) => `
            <div style="display:grid;grid-template-columns:130px 1fr 78px;align-items:center;gap:8px;font-size:12px">
              <span class="text-muted">${escapeHtml(s.label)}</span>
              <div class="bar-track"><div class="bar-fill" style="width:${((100 * s.val) / maxV).toFixed(1)}%;background:${s.color}"></div></div>
              <span class="tnum" style="text-align:right;font-weight:600">${fmtNum(s.val)}</span>
            </div>`
          )
          .join("")}
      </div>
    `;
  }

  function renderScatterPlot() {
    const host = document.getElementById("scatter-chart");
    if (!host) return;
    const appMeta = state.data?.metadata || {};
    const isSynthGbif = Boolean(appMeta.gbif_is_synthetic);
    const isStatewide = appMeta.forest_data_status === "statewide";

    const W = 540, H = 266, pl = 48, pr = 22, pt = 18, pb = 38;
    const pw = W - pl - pr, ph = H - pt - pb;

    const zeroDists = state.data.districts.filter((d) => d.gbif.eligible_occurrence_records === 0);
    const activeDists = state.data.districts.filter((d) => d.gbif.eligible_occurrence_records > 0);
    const rawMaxX = Math.max(5, ...state.data.districts.map((d) => Number(d.gbif.eligible_occurrence_records || 0)));
    const rawMaxY = Math.max(5, ...state.data.districts.map((d) => Number(d.gbif.unique_species_count || 0)));
    const useLogX = !isSynthGbif && rawMaxX > 50;

    let xFor, yFor, grid = "";
    if (useLogX) {
      const minLog = 2; /* 100 */
      const maxLog = Math.max(5.6, Math.ceil((Math.log10(rawMaxX) + 0.12) * 10) / 10); /* covers >=313k..500k */
      const niceYMax = Math.max(200, Math.ceil(rawMaxY / 200) * 200);
      xFor = (v) => pl + ((Math.log10(Math.max(100, v)) - minLog) / (maxLog - minLog)) * pw;
      yFor = (v) => pt + ph - (v / niceYMax) * ph;

      const xTicks = [
        { v: 100, lbl: "100" },
        { v: 1000, lbl: "1k" },
        { v: 10000, lbl: "10k" },
        { v: 100000, lbl: "100k" },
        { v: 350000, lbl: "350k" },
      ];
      const yStep = niceYMax / 4;
      const yTicks = [0, yStep, yStep * 2, yStep * 3, niceYMax];
      grid =
        yTicks
          .map(
            (v) =>
              `<line x1="${pl}" y1="${yFor(v).toFixed(1)}" x2="${W - pr}" y2="${yFor(v).toFixed(1)}" stroke="var(--grid)" stroke-width="1"/>
               <text x="${pl - 8}" y="${(yFor(v) + 3).toFixed(1)}" text-anchor="end" fill="var(--muted)" font-size="10">${fmtNum(Math.round(v))}</text>`
          )
          .join("") +
        xTicks
          .map(
            (t) =>
              `<line x1="${xFor(t.v).toFixed(1)}" y1="${pt}" x2="${xFor(t.v).toFixed(1)}" y2="${pt + ph}" stroke="var(--grid)" stroke-width="1" stroke-dasharray="2 3"/>
               <text x="${xFor(t.v).toFixed(1)}" y="${H - 14}" text-anchor="middle" fill="var(--muted)" font-size="10">${t.lbl}</text>`
          )
          .join("");
    } else {
      const maxX = Math.max(5, rawMaxX);
      const maxY = Math.max(5, rawMaxY);
      xFor = (v) => pl + (v / maxX) * pw;
      yFor = (v) => pt + ph - (v / maxY) * ph;
      grid = [0, 1, 2, 3, 4, 5]
        .map(
          (v) =>
            `<line x1="${pl}" y1="${yFor(v).toFixed(1)}" x2="${W - pr}" y2="${yFor(v).toFixed(1)}" stroke="var(--grid)" stroke-width="1"/>
             <text x="${pl - 8}" y="${(yFor(v) + 3).toFixed(1)}" text-anchor="end" fill="var(--muted)" font-size="10">${toDisplayDigits(v)}</text>
             <text x="${xFor(v).toFixed(1)}" y="${H - 14}" text-anchor="middle" fill="var(--muted)" font-size="10">${toDisplayDigits(v)}</text>`
        )
        .join("");
    }

    const labelFocusSlugs = new Set(["khordha", "cuttack", "mayurbhanj", "puri", "anugul", "kandhamal", "deogarh", "malkangiri"]);
    const points = activeDists
      .map((d) => {
        const cx = xFor(d.gbif.eligible_occurrence_records);
        const cy = yFor(d.gbif.unique_species_count);
        const isSel = d.district_slug === state.selectedSlug;
        const fill = d.forest_available ? "var(--accent)" : "var(--teal)";
        const showText = isSynthGbif || isSel || labelFocusSlugs.has(d.district_slug);
        const anchorEnd = cx > W - 95;
        const dx = anchorEnd ? -9 : 9;
        const dy = d.district_slug === "mayurbhanj" ? 11 : d.district_slug === "puri" ? -6 : 3;
        return `
          <g class="scatter-pt" data-scatter-slug="${escapeHtml(d.district_slug)}" style="cursor:pointer">
            ${isSel ? `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="10.5" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-dasharray="3 2"/>` : ""}
            <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${isSynthGbif ? 7 : isSel ? 6.2 : 5}" fill="${fill}" fill-opacity="${isSynthGbif ? "1" : "0.86"}" stroke="var(--surface)" stroke-width="1.5"></circle>
            ${showText ? `<text x="${(cx + dx).toFixed(1)}" y="${(cy + dy).toFixed(1)}" text-anchor="${anchorEnd ? "end" : "start"}" fill="var(--ink)" font-size="10" font-weight="${isSel ? "700" : "500"}">${escapeHtml(getDistrictName(d))}</text>` : ""}
          </g>
        `;
      })
      .join("");

    const xAxisTitle = useLogX ? "Eligible GBIF occurrences (log10 sampling effort)" : isSynthGbif ? "Eligible GBIF occurrences (Synthetic Demo)" : "Eligible GBIF occurrences";
    const yAxisTitle = isSynthGbif ? "Unique species (Demo)" : "Unique species (speciesKey)";

    host.innerHTML = `
      <div style="display:flex;gap:12px;flex-wrap:wrap;font-size:11.5px;margin-bottom:6px;color:var(--muted)">
        <span><span style="display:inline-block;width:9px;height:9px;border-radius:999px;background:var(--accent);margin-right:4px"></span>${isStatewide ? "Verified Forest + GBIF" : "Forest Pilot + GBIF"}</span>
        ${!isStatewide ? `<span><span style="display:inline-block;width:9px;height:9px;border-radius:999px;background:var(--teal);margin-right:4px"></span>Forest Pending + GBIF</span>` : ""}
        ${zeroDists.length > 0 ? `<span><span style="display:inline-block;width:9px;height:9px;border-radius:999px;border:1.5px dashed var(--muted);margin-right:4px"></span>0 records (${zeroDists.length})</span>` : ""}
      </div>
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block" role="img" aria-label="Sampling effort versus species count scatter plot">
        ${grid}
        <line x1="${pl}" y1="${pt + ph}" x2="${W - pr}" y2="${pt + ph}" stroke="var(--muted)" stroke-width="1.2"/>
        <line x1="${pl}" y1="${pt}" x2="${pl}" y2="${pt + ph}" stroke="var(--muted)" stroke-width="1.2"/>
        ${zeroDists.length > 0 ? `<circle cx="${xFor(0).toFixed(1)}" cy="${yFor(0).toFixed(1)}" r="9" fill="var(--surface2)" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="3 2"></circle><text x="${(xFor(0) + 14).toFixed(1)}" y="${(yFor(0) - 4).toFixed(1)}" fill="var(--muted)" font-size="10.5">${fmtNum(zeroDists.length)} zero-record districts at (0, 0)</text>` : ""}
        ${points}
        <text x="12" y="${H / 2}" text-anchor="middle" fill="var(--muted)" font-size="10" transform="rotate(-90 12 ${H / 2})">${escapeHtml(yAxisTitle)}</text>
        <text x="${W / 2}" y="${H - 1}" text-anchor="middle" fill="var(--muted)" font-size="10">${escapeHtml(xAxisTitle)}</text>
      </svg>
      <div id="scatter-tip" class="map-tooltip" hidden></div>
    `;

    const scatterHow = document.getElementById("scatter-how-to-read");
    if (scatterHow) {
      scatterHow.innerHTML = isSynthGbif
        ? `<strong style="color:var(--ink)">How to read this plot:</strong> Each point represents one district in the offline GBIF verification fixture. Tightly clustered <strong>${fmtNum(zeroDists.length)} districts sit at (0, 0)</strong> solely because no fixture records fell within them — not ecological absence.`
        : `<strong style="color:var(--ink)">How to read this plot:</strong> Horizontal position uses a <code class="font-mono">log10</code> scale of eligible GBIF occurrences (from <strong>${fmtNum(Math.min(...activeDists.map((x) => x.gbif.eligible_occurrence_records)))}</strong> in Deogarh to <strong>${fmtNum(rawMaxX)}</strong> in Khordha); vertical position shows documented <code class="font-mono">speciesKey</code> count (up to <strong>${fmtNum(rawMaxY)}</strong>). Urban/coastal observer hubs sit further right regardless of forest canopy cover.`;
    }

    const sTip = document.getElementById("scatter-tip");
    host.querySelectorAll("[data-scatter-slug]").forEach((pt) => {
      const slug = pt.getAttribute("data-scatter-slug");
      pt.addEventListener("mouseenter", (ev) => {
        const d = state.bySlug.get(slug);
        if (!d || !sTip) return;
        const rBox = host.getBoundingClientRect();
        sTip.innerHTML = `<strong>${escapeHtml(getDistrictName(d))}</strong><br/>${fmtNum(d.gbif.eligible_occurrence_records)} eligible · ${fmtNum(d.gbif.unique_species_count)} species`;
        sTip.hidden = false;
        sTip.style.left = `${Math.max(8, Math.min(ev.clientX - rBox.left + 12, rBox.width - 190))}px`;
        sTip.style.top = `${Math.max(8, ev.clientY - rBox.top - 10)}px`;
      });
      pt.addEventListener("mouseleave", () => { if (sTip) sTip.hidden = true; });
      pt.addEventListener("click", () => {
        Snd.select();
        selectDistrict(slug);
      });
    });
  }

  function renderQualityList() {
    const host = document.getElementById("quality-list");
    if (!host) return;
    const isSynthGbif = Boolean(state.data?.metadata?.gbif_is_synthetic);
    const c = state.data.gbif_quality_control.counts;
    const dists = state.data.gbif_quality_control.distributions || {};
    const basis = dists.basis_of_record_eligible || {};
    let eligibleTotal = 0;
    let withSpecies = 0;
    let withUncertainty = 0;
    for (const d of state.data.districts) {
      eligibleTotal += Number(d.gbif.eligible_occurrence_records || 0);
      withSpecies += Number(d.gbif.eligible_with_species_count || 0);
      withUncertainty += Number(d.gbif.eligible_with_uncertainty_count || 0);
    }
    const speciesPct = eligibleTotal > 0 ? (100 * withSpecies) / eligibleTotal : 0;
    const uncertaintyPct = eligibleTotal > 0 ? (100 * withUncertainty) / eligibleTotal : 0;
    const tag = isSynthGbif ? " (Demo)" : "";
    const maxUnc = state.data.gbif_quality_control.cleaning_parameters?.max_uncertainty_m || 1000;
    const rows = [
      { k: `Excluded during QC${tag}`, v: `${fmtNum(c.excluded_from_analysis_records)} / ${fmtNum(c.records_retrieved)} (outside Odisha, date <2000 or >2025, uncertainty >${fmtNum(maxUnc)} m, missing taxon)` },
      { k: `Species-level resolution${tag}`, v: `${fmtNum(withSpecies)} / ${fmtNum(eligibleTotal)} (${fmtNum(speciesPct, 1, "%")}) across eligible records` },
      { k: "Coordinate uncertainty reported", v: `${fmtNum(withUncertainty)} / ${fmtNum(eligibleTotal)} (${fmtNum(uncertaintyPct, 1, "%")}) <= ${fmtNum(maxUnc, 0, " m")} (unreported kept with explicit caveat)` },
      { k: "Basis of record (eligible)", v: Object.entries(basis).map(([k, v]) => `${k.replaceAll("_", " ")}: ${fmtNum(v)}`).join(" · ") || "—" },
    ];
    host.innerHTML = rows
      .map(
        (r) => `<div class="surface-soft" style="padding:10px 12px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap">
          <span style="font-weight:600;font-size:12.5px">${escapeHtml(r.k)}</span>
          <span class="text-muted tnum" style="font-size:12.5px">${escapeHtml(r.v)}</span>
        </div>`
      )
      .join("");
  }

  function renderSpeciesGallery() {
    const grid = document.getElementById("species-grid");
    if (!grid) return;
    grid.innerHTML = SPECIES_DEF.map((sp, idx) => {
      const dispName = state.lang === "or" ? sp.nameOr : sp.name;
      const isHighlighted = state.habitatSpecies === sp.id;
      return `
        <article class="species-card" data-species-id="${escapeHtml(sp.id)}">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px">
            <div class="medallion">${speciesIcon(sp.id)}</div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px">
              <span style="display:inline-block;padding:3px 9px;border-radius:999px;font-size:10px;font-weight:700;letter-spacing:0.05em;color:#FFFFFF;background:${sp.color}">${escapeHtml(sp.cls)}</span>
              <span class="badge-pill amber" style="font-size:9.5px;padding:2px 7px">Illustrative</span>
            </div>
          </div>
          <h4 class="font-display" style="margin:10px 0 2px;font-size:1.05rem">${escapeHtml(dispName)}</h4>
          <div class="text-muted" style="font-size:12px"><em>${escapeHtml(sp.sci)}</em></div>
          <div class="text-muted" style="font-size:11.5px;margin-top:4px">${escapeHtml(sp.dist)}</div>
          <div style="display:flex;gap:8px;margin-top:12px">
            <button type="button" class="sp-hab-btn ${isHighlighted ? "btn-primary" : "btn-secondary"}" data-hab-id="${escapeHtml(sp.id)}" aria-pressed="${isHighlighted}" style="flex:1;justify-content:center;padding:6px 10px;font-size:12px">
              ${escapeHtml(isHighlighted ? L("hideHabitat") : L("showHabitat"))}
            </button>
            <button type="button" class="sp-detail-btn btn-secondary" data-det-idx="${idx}" aria-expanded="false" style="padding:6px 11px;font-size:12px">
              ${escapeHtml(L("detailsBtn"))} ▾
            </button>
          </div>
          <div class="species-detail" id="guild-detail-${idx}">
            <div style="padding-top:10px;border-top:1px solid var(--line-soft);margin-top:10px;font-size:12px;color:var(--muted);line-height:1.5">
              <div><strong>Zones:</strong> ${escapeHtml(sp.zones.join(" · "))}</div>
              <div style="margin-top:4px">${escapeHtml(sp.note)}</div>
            </div>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll(".sp-hab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const spId = btn.getAttribute("data-hab-id");
        state.habitatSpecies = state.habitatSpecies === spId ? null : spId;
        Snd.select();
        renderMap();
        renderSpeciesGallery();
        if (state.habitatSpecies) {
          document.getElementById("map")?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
        }
      });
    });

    grid.querySelectorAll(".sp-detail-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = btn.getAttribute("data-det-idx");
        const det = document.getElementById(`guild-detail-${idx}`);
        if (!det) return;
        const open = det.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(open));
        btn.textContent = `${L("detailsBtn")} ${open ? "▴" : "▾"}`;
        Snd.click();
      });
    });
  }

  /* -------------------- #detail District Profile & Print Brief -------------------- */
  function buildTaxonDonutSvg(d) {
    const isSynthGbif = Boolean(state.data?.metadata?.gbif_is_synthetic);
    const groups = TAXON_PALETTE.map((t) => ({ ...t, val: Number(d.gbif[t.key] || 0) })).filter((g) => g.val > 0);
    const total = groups.reduce((s, g) => s + g.val, 0);
    if (total === 0) {
      return `
        <svg viewBox="0 0 180 180" style="width:155px;height:155px;display:block" aria-label="No GBIF records">
          <circle cx="90" cy="90" r="62" fill="none" stroke="var(--bar-track)" stroke-width="20"></circle>
          <text x="90" y="88" text-anchor="middle" fill="var(--ink)" font-family="var(--font-display)" font-size="20" font-weight="600">${fmtNum(0)}</text>
          <text x="90" y="106" text-anchor="middle" fill="var(--muted)" font-size="10">${isSynthGbif ? "0 Demo records" : "0 records"}</text>
        </svg>
      `;
    }
    const r = 62, circ = 2 * Math.PI * r;
    let offset = 0;
    const arcs = groups
      .map((g) => {
        const dash = (g.val / total) * circ;
        const el = `<circle class="donut-pop" cx="90" cy="90" r="${r}" fill="none" stroke="${g.color}" stroke-width="20" stroke-dasharray="${dash.toFixed(2)} ${(circ - dash).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 90 90)"><title>${escapeHtml(g.label)}: ${g.val}</title></circle>`;
        offset += dash;
        return el;
      })
      .join("");
    return `
      <svg viewBox="0 0 180 180" style="width:155px;height:155px;display:block" aria-label="Taxonomic donut chart">
        ${arcs}
        <text x="90" y="88" text-anchor="middle" fill="var(--ink)" font-family="var(--font-display)" font-size="22" font-weight="600">${fmtNum(total)}</text>
        <text x="90" y="106" text-anchor="middle" fill="var(--muted)" font-size="10">${isSynthGbif ? "Eligible (Demo)" : "Eligible GBIF"}</text>
      </svg>
    `;
  }

  function buildDistrictSparkSvg(d, opts = {}) {
    const arr = getForestAnnual(d, state.threshold);
    if (!d.forest_available || !arr.length) {
      return `<div class="surface-subtle" style="padding:26px;text-align:center;font-size:12.5px;color:var(--muted)">Hansen 2001–2025 raster loss series pending processing for ${escapeHtml(getDistrictName(d))}.</div>`;
    }
    const W = opts.compact ? 320 : 400;
    const H = opts.compact ? 140 : 135;
    const padL = opts.compact ? 34 : 20, padR = 14, padT = 14, padB = 22;
    const pw = W - padL - padR, ph = H - padT - padB;
    const maxV = Math.max(5, ...arr.map((r) => Number(r.annual_loss_area_ha || 0)));
    const xFor = (i) => padL + (i / Math.max(1, arr.length - 1)) * pw;
    const yFor = (v) => padT + ph - (v / maxV) * ph;
    const pts = arr.map((r, i) => `${i === 0 ? "M" : "L"}${xFor(i).toFixed(1)},${yFor(Number(r.annual_loss_area_ha || 0)).toFixed(1)}`).join(" ");
    const areaPts = `${pts} L${xFor(arr.length - 1).toFixed(1)},${padT + ph} L${xFor(0).toFixed(1)},${padT + ph} Z`;
    const gradId = opts.animateMotion ? "spSparkFill" : "detSparkFill";
    const svgId = opts.animateMotion ? "sp-spark" : "detail-lossline";
    const strokeCol = opts.animateMotion ? "var(--amber)" : "var(--clay)";

    let peakRow = arr[0];
    for (const r of arr) {
      if (Number(r.annual_loss_area_ha || 0) > Number(peakRow.annual_loss_area_ha || 0)) peakRow = r;
    }

    const motionDot =
      opts.animateMotion && !prefersReduced
        ? `<circle r="4" fill="var(--ink)"><animateMotion dur="4.2s" repeatCount="indefinite" path="${pts}"/></circle>`
        : "";

    const hoverLayer = opts.interactive
      ? `<g id="detail-loss-hover" opacity="0" pointer-events="none">
          <line id="detail-loss-cross" x1="0" y1="${padT}" x2="0" y2="${padT + ph}" stroke="var(--ink)" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="3 3"></line>
          <circle id="detail-loss-dot" r="4" fill="${strokeCol}" stroke="var(--surface)" stroke-width="1.8"></circle>
        </g>
        <rect id="detail-loss-zone" x="${padL}" y="${padT}" width="${pw}" height="${ph}" fill="transparent" style="cursor:crosshair"></rect>`
      : "";

    return `
      <svg id="${svgId}" viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block" aria-label="District 2001 to 2025 loss trajectory">
        <defs><linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${strokeCol}" stop-opacity="0.34"/><stop offset="100%" stop-color="${strokeCol}" stop-opacity="0.03"/></linearGradient></defs>
        <line x1="${padL}" y1="${padT + ph}" x2="${W - padR}" y2="${padT + ph}" stroke="var(--line)" stroke-width="1"/>
        ${opts.interactive ? `<text x="${padL - 6}" y="${padT + 4}" text-anchor="end" fill="var(--muted)" font-size="9">${toDisplayDigits(Math.round(maxV))}</text><text x="${padL - 6}" y="${padT + ph + 3}" text-anchor="end" fill="var(--muted)" font-size="9">${toDisplayDigits(0)}</text>` : ""}
        <path d="${areaPts}" fill="url(#${gradId})"></path>
        <path d="${pts}" fill="none" stroke="${strokeCol}" stroke-width="2.2" class="draw-line"></path>
        ${motionDot}
        ${hoverLayer}
        <text x="${padL}" y="${H - 5}" fill="var(--muted)" font-size="10">${toDisplayDigits("2001")}</text>
        <text x="${W - padR}" y="${H - 5}" text-anchor="end" fill="var(--muted)" font-size="10">${toDisplayDigits("2025")}</text>
        <text x="${W - padR}" y="11" text-anchor="end" fill="var(--muted)" font-size="9.5">Peak ${toDisplayDigits(peakRow.year)}: ${fmtNum(peakRow.annual_loss_area_ha, 1, " ha")}</text>
      </svg>
    `;
  }

  function renderDetailPanel() {
    const panel = document.getElementById("detail-panel");
    const ph = document.getElementById("detail-placeholder");
    const actionBtns = document.getElementById("detail-action-btns");
    if (!panel) return;

    document.querySelectorAll("#detail-quick-picks [data-pick]").forEach((btn) => {
      const active = state.selectedSlug && btn.getAttribute("data-pick") === state.selectedSlug;
      btn.classList.toggle("active", Boolean(active));
      btn.setAttribute("aria-pressed", String(Boolean(active)));
    });

    if (!state.selectedSlug) {
      if (ph) ph.hidden = false;
      panel.hidden = true;
      if (actionBtns) actionBtns.hidden = true;
      return;
    }

    const d = state.bySlug.get(state.selectedSlug);
    if (!d) return;
    if (ph) ph.hidden = true;
    panel.hidden = false;
    if (actionBtns) actionBtns.hidden = false;

    const appMeta = state.data?.metadata || {};
    const isStatewide = appMeta.forest_data_status === "statewide";
    const isSynthGbif = Boolean(appMeta.gbif_is_synthetic);
    const meta = getDistrictMeta(d.district_slug);
    const f = getForestSummary(d);
    const fq = d.forest_quality;
    const arr = getForestAnnual(d, state.threshold);
    let peakRow = arr[0] || null;
    for (const r of arr) {
      if (Number(r.annual_loss_area_ha || 0) > Number(peakRow?.annual_loss_area_ha || 0)) peakRow = r;
    }

    const insightText = d.forest_available
      ? `${getDistrictName(d)} carries ${fmtNum(f.baseline_canopy_percent_of_mapped_land, 2, "%")} tree cover at the >=${state.threshold}% threshold (${fmtNum(f.baseline_canopy_area_ha, 1, " ha")} across ${fmtNum(f.mapped_land_area_ha, 0, " ha")} mapped land), recording ${fmtNum(f.cumulative_loss_area_ha_2001_2025, 1, " ha")} cumulative canopy loss from 2001–2025.`
      : `${getDistrictName(d)} is cleanly included in the 30-district state registry, with Hansen GFC v1.13 forest clipping and annual 2001–2025 statistics currently queued as Pending.`;

    panel.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;border-bottom:1px solid var(--line-soft);padding-bottom:14px;margin-bottom:16px">
        <div>
          <span class="badge-pill ${d.forest_available ? "accent" : "amber"}">${d.forest_available ? (isStatewide ? "Hansen Verified Forest" : "Verified Forest Pilot") : "Forest Pending"}</span>
          <h3 class="font-display" style="margin:6px 0 2px;font-size:1.7rem">${escapeHtml(getDistrictName(d))} <span class="text-muted" style="font-size:1rem;font-weight:400">(${escapeHtml(d.district_id)})</span></h3>
          <div class="text-muted" style="font-size:13px">${escapeHtml(meta.zone)} · ${escapeHtml(meta.note)}</div>
        </div>
        <div class="text-muted font-mono" style="font-size:11.5px;align-self:flex-end">
          Threshold &gt;=${state.threshold}% · Slug: ${escapeHtml(d.district_slug)}
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin-bottom:18px">
        <div class="mini-stat">
          <div class="mini-stat-label">Canopy (&gt;=${state.threshold}%)</div>
          <div class="mini-stat-val tnum">${f ? fmtNum(f.baseline_canopy_percent_of_mapped_land, 2, "%") : L("pendingWord")}</div>
          <div class="text-muted" style="font-size:11px">${f ? fmtNum(f.baseline_canopy_area_ha, 1, " ha") : "Pending raster run"}</div>
        </div>
        <div class="mini-stat">
          <div class="mini-stat-label">2001–25 Loss</div>
          <div class="mini-stat-val tnum ${f ? "text-clay" : ""}">${f ? fmtNum(f.cumulative_loss_area_ha_2001_2025, 1, " ha") : L("pendingWord")}</div>
          <div class="text-muted" style="font-size:11px">${f ? `${fmtNum(f.cumulative_loss_percent_of_baseline_canopy, 2, "%")} of canopy` : "No extrapolation"}</div>
        </div>
        <div class="mini-stat">
          <div class="mini-stat-label">${isSynthGbif ? "GBIF Eligible (Demo)" : "GBIF Eligible"}</div>
          <div class="mini-stat-val tnum">${fmtNum(d.gbif.eligible_occurrence_records)}</div>
          <div class="text-muted" style="font-size:11px">${fmtNum(d.gbif.excluded_assigned_records)} excluded during QC</div>
        </div>
        <div class="mini-stat">
          <div class="mini-stat-label">${isSynthGbif ? "Species / Genera (Demo)" : "Species / Genera"}</div>
          <div class="mini-stat-val tnum">${fmtNum(d.gbif.unique_species_count)} / ${fmtNum(d.gbif.unique_genus_count)}</div>
          <div class="text-muted" style="font-size:11px">${d.gbif.earliest_event_year ? `${toDisplayDigits(d.gbif.earliest_event_year)}–${toDisplayDigits(d.gbif.latest_event_year)}` : "No years documented"}</div>
        </div>
      </div>

      <div class="grid-2" style="align-items:center">
        <div class="surface-soft" style="padding:16px;display:flex;align-items:center;gap:18px;flex-wrap:wrap">
          ${buildTaxonDonutSvg(d)}
          <div style="flex:1;min-width:170px">
            <h4 style="margin:0 0 6px;font-size:14px">${isSynthGbif ? "Taxonomic Composition (Demo)" : "Taxonomic Composition (GBIF)"}</h4>
            <p class="text-muted" style="margin:0;font-size:12.5px">${escapeHtml(d.gbif.data_interpretation_note)}</p>
          </div>
        </div>

        <div class="surface-soft" style="padding:16px">
          <h4 style="margin:0 0 8px;font-size:14px">Annual Loss Trajectory (2001–2025)</h4>
          <div id="detail-loss-wrap" style="position:relative">
            ${buildDistrictSparkSvg(d, { compact: true, interactive: true })}
            <div id="detail-loss-tip" class="map-tooltip" hidden></div>
          </div>
          <p class="text-muted tnum" style="margin:6px 0 0;font-size:11.5px">${peakRow ? `Peak verified year: ${toDisplayDigits(peakRow.year)} (${fmtNum(peakRow.annual_loss_area_ha, 1, " ha")}) — hover curve for yearly values` : "Annual series pending raster processing."}</p>
        </div>
      </div>

      <div class="grid-2" style="margin-top:16px">
        <div class="surface-soft" style="padding:14px 16px">
          <strong style="font-size:13px">Ecological &amp; Raster Summary</strong>
          <p class="text-muted" style="margin:6px 0 0;font-size:12.5px;line-height:1.55">${escapeHtml(insightText)}</p>
        </div>
        <div class="surface-soft" style="padding:14px 16px;font-size:12.5px">
          <strong style="font-size:13px">District Quality-Control Notes</strong>
          <ul class="text-muted" style="margin:6px 0 0;padding-left:18px;line-height:1.55">
            <li>Raster QC: ${fq ? `${escapeHtml(fq.status)} (${fmtNum(fq.permanent_water_area_ha, 1, " ha")} permanent water)` : "Pending clip execution"}</li>
            <li>GBIF Boundary matches: ${fmtNum(d.gbif.boundary_matched_eligible_records)} · Possible duplicates: ${fmtNum(d.gbif.possible_duplicate_eligible_records)}</li>
            <li>Median uncertainty: ${d.gbif.median_coordinate_uncertainty_m ? fmtNum(d.gbif.median_coordinate_uncertainty_m, 0, " m") : "N/A"} · Licenses: ${escapeHtml(d.gbif.unique_license_types || "None in fixture")}</li>
          </ul>
        </div>
      </div>
    `;

    /* Wire interactive hover on #detail-lossline */
    const zone = document.getElementById("detail-loss-zone");
    const svg = document.getElementById("detail-lossline");
    const hg = document.getElementById("detail-loss-hover");
    const cross = document.getElementById("detail-loss-cross");
    const dot = document.getElementById("detail-loss-dot");
    const tip = document.getElementById("detail-loss-tip");
    const wrap = document.getElementById("detail-loss-wrap");
    if (zone && svg && hg && cross && dot && tip && wrap && arr.length) {
      const W = 320, H = 140, padL = 34, padR = 14, padT = 14, padB = 22;
      const pw = W - padL - padR, ph = H - padT - padB;
      const maxV = Math.max(5, ...arr.map((r) => Number(r.annual_loss_area_ha || 0)));
      const showAt = (clientX) => {
        const box = svg.getBoundingClientRect();
        const relX = ((clientX - box.left) / Math.max(1, box.width)) * W;
        const idx = Math.max(0, Math.min(arr.length - 1, Math.round(((relX - padL) / pw) * (arr.length - 1))));
        const row = arr[idx];
        const cx = padL + (idx / Math.max(1, arr.length - 1)) * pw;
        const cy = padT + ph - (Number(row.annual_loss_area_ha || 0) / maxV) * ph;
        hg.setAttribute("opacity", "1");
        cross.setAttribute("x1", cx.toFixed(1));
        cross.setAttribute("x2", cx.toFixed(1));
        dot.setAttribute("cx", cx.toFixed(1));
        dot.setAttribute("cy", cy.toFixed(1));
        tip.innerHTML = `<strong>${toDisplayDigits(row.year)}</strong> · <strong>${fmtNum(row.annual_loss_area_ha, 1, " ha")}</strong> (${fmtNum(row.annual_loss_percent_of_baseline_canopy, 3, "%")})`;
        tip.hidden = false;
        const wBox = wrap.getBoundingClientRect();
        tip.style.left = `${Math.max(4, Math.min((cx / W) * wBox.width + 8, wBox.width - 175))}px`;
        tip.style.top = `4px`;
      };
      const hide = () => {
        hg.setAttribute("opacity", "0");
        tip.hidden = true;
      };
      zone.addEventListener("mousemove", (ev) => showAt(ev.clientX));
      zone.addEventListener("touchmove", (ev) => { if (ev.touches[0]) showAt(ev.touches[0].clientX); }, { passive: true });
      zone.addEventListener("mouseleave", hide);
      zone.addEventListener("touchend", hide);
    }
  }

  /* -------------------- #methodology, Table & Export -------------------- */
  function renderMethodology() {
    const meta = state.data.metadata;
    const isStatewide = meta.forest_data_status === "statewide";
    const isSynthGbif = Boolean(meta.gbif_is_synthetic);
    const qc = state.data.gbif_quality_control?.counts || {};
    const cards = document.getElementById("methodology-cards");
    if (cards) {
      cards.innerHTML = `
        <article class="surface-card card-pad">
          <span class="badge-pill accent">${isStatewide ? `Tier 1 · Statewide Hansen (${fmtNum(meta.forest_districts_available)}/${fmtNum(meta.district_count)})` : "Tier 1 · Real Raster Pilot (2/30)"}</span>
          <h3 class="font-display" style="margin:10px 0 6px;font-size:1.1rem">Hansen GFC v1.13 Clipped Outputs</h3>
          <p class="text-muted" style="margin:0;font-size:12.5px;line-height:1.55">${isStatewide ? "All 30 Odisha districts are validated against" : "Anugul and Puri are validated against"} ${escapeHtml(meta.forest_source)} on native <code class="font-mono">EPSG:4326</code> rasters using row-wise WGS84 ellipsoidal geodesic pixel areas (<code class="font-mono">datamask == 1</code> mapped-land denominator; ${escapeHtml(meta.boundary_source_crs)} → ${escapeHtml(meta.boundary_web_crs)}). ${escapeHtml(meta.forest_temporal_break_note || "")}</p>
        </article>
        <article class="surface-card card-pad">
          <span class="badge-pill ${isStatewide ? "accent" : "amber"}">${isStatewide ? "Tier 2 · Pilot Regression & QC Verified" : "Tier 2 · Queued Statewide (28/30)"}</span>
          <h3 class="font-display" style="margin:10px 0 6px;font-size:1.1rem">${isStatewide ? "Exact Pilot Gate & Mapping Invariants" : "Explicit Null / Pending Integrity"}</h3>
          <p class="text-muted" style="margin:0;font-size:12.5px;line-height:1.55">${isStatewide ? "Anugul and Puri re-runs match the committed pilot baseline with zero integer pixel differences, zero unmapped pixels (datamask == 0), and deterministic SHA-256 district joins across both 30% and 10% canopy thresholds." : "The remaining 28 districts stay <code class=\"font-mono\">null</code> until full tile 20N_080E + 30N_080E zonal runs are completed. Pending districts are never coerced to zero."}</p>
        </article>
        <article class="surface-card card-pad">
          <span class="badge-pill ${isSynthGbif ? "" : "accent"}">${isSynthGbif ? "Tier 3 · GBIF Offline Fixture" : "Tier 3 · GBIF DwC-A (0027038-261118162104854)"}</span>
          <h3 class="font-display" style="margin:10px 0 6px;font-size:1.1rem">${isSynthGbif ? "Presence-Only Caveat" : "Presence-Only QC & Licensing"}</h3>
          <p class="text-muted" style="margin:0;font-size:12.5px;line-height:1.55">${escapeHtml(meta.gbif_interpretation_caveat)}${isSynthGbif ? "" : ` Filtered ${fmtNum(qc.records_retrieved)} → ${fmtNum(qc.analysis_eligible_records)} eligible records (2000–2025, valid ≤1,000 m or unreported uncertainty retained with disclosure, HUMAN_OBSERVATION &amp; PRESERVED_SPECIMEN; recordedBy &amp; identifiedBy stripped, zero contributor names published) across 210 datasets (CC0 / CC BY / CC BY-NC).`}</p>
        </article>
      `;
    }

    const tf = document.getElementById("table-filter");
    if (tf && isStatewide) {
      tf.innerHTML = `
        <option value="all">All (30 districts)</option>
        <option value="forest_real">Forest Verified (${meta.forest_districts_available})</option>
        <option value="gbif_nonzero">GBIF &gt; 0 (${meta.gbif_nonzero_districts})</option>
      `;
    }
    const thElig = document.getElementById("th-gbif-elig");
    const thSpp = document.getElementById("th-gbif-spp");
    if (thElig) thElig.textContent = isSynthGbif ? "GBIF Eligible (Demo)" : "GBIF Eligible";
    if (thSpp) thSpp.textContent = isSynthGbif ? "Species (Demo)" : "Species";

    const prov = document.getElementById("provenance-box");
    if (prov) {
      const entries = Object.entries(meta.provenance_sha256 || {});
      prov.innerHTML = `
        <h3 style="margin:0 0 8px;font-size:14px;font-weight:600">Packaged Source Provenance (SHA-256)</h3>
        <div class="text-muted" style="font-size:12px;margin-bottom:10px">Generated UTC: <code class="font-mono">${escapeHtml(state.data.generated_at_utc)}</code> · Join key: <code class="font-mono">${escapeHtml(meta.join_key_rule)}</code></div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:8px;font-size:11.5px">
          ${entries
            .map(
              ([k, h]) => `<div class="surface-soft" style="padding:8px 10px;overflow:hidden;text-overflow:ellipsis">
                <div style="font-weight:600">${escapeHtml(k)}</div>
                <div class="font-mono text-muted" style="font-size:10.5px;word-break:break-all">${escapeHtml(h)}</div>
              </div>`
            )
            .join("")}
        </div>
      `;
    }

    renderDistrictsTable();
  }

  function renderDistrictsTable() {
    const tbody = document.getElementById("districts-tbody");
    if (!tbody) return;
    const q = (document.getElementById("table-search")?.value || "").trim().toLowerCase();
    const filter = document.getElementById("table-filter")?.value || "all";

    const isStatewide = state.data?.metadata?.forest_data_status === "statewide";
    const rows = state.data.districts.filter((d) => {
      const m = getDistrictMeta(d.district_slug);
      if (q && !d.district.toLowerCase().includes(q) && !m.zone.toLowerCase().includes(q) && !d.district_id.toLowerCase().includes(q)) return false;
      if ((filter === "forest_pilot" || filter === "forest_real") && !d.forest_available) return false;
      if (filter === "forest_pending" && d.forest_available) return false;
      if (filter === "gbif_nonzero" && d.gbif.eligible_occurrence_records <= 0) return false;
      return true;
    });

    tbody.innerHTML = rows
      .map((d) => {
        const m = getDistrictMeta(d.district_slug);
        const f = getForestSummary(d);
        const sel = d.district_slug === state.selectedSlug ? " class=\"selected\"" : "";
        return `
          <tr${sel} data-row-slug="${escapeHtml(d.district_slug)}">
            <td><strong>${escapeHtml(getDistrictName(d))}</strong></td>
            <td class="font-mono">${escapeHtml(d.district_id)}</td>
            <td>${escapeHtml(m.zone)}</td>
            <td>${d.forest_available ? `<span class="badge-pill accent">${isStatewide ? "Verified" : "Pilot Real"}</span>` : `<span class="badge-pill amber">Pending</span>`}</td>
            <td class="tnum">${f ? fmtNum(f.baseline_canopy_percent_of_mapped_land, 2, "%") : "—"}</td>
            <td class="tnum">${f ? fmtNum(f.cumulative_loss_area_ha_2001_2025, 1, " ha") : "—"}</td>
            <td class="tnum">${fmtNum(d.gbif.eligible_occurrence_records)}</td>
            <td class="tnum">${fmtNum(d.gbif.unique_species_count)}</td>
          </tr>
        `;
      })
      .join("");

    tbody.querySelectorAll("[data-row-slug]").forEach((tr) => {
      tr.addEventListener("click", () => {
        Snd.select();
        selectDistrict(tr.getAttribute("data-row-slug"));
      });
    });
  }

  function csvCell(v) {
    if (v === null || v === undefined) return "";
    const s = String(v);
    return /[",\r\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
  }

  function triggerDownload(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportCsv() {
    const header = [
      "district_slug",
      "district",
      "district_id",
      "physiographic_zone",
      "forest_available",
      "canopy_threshold_pct",
      "baseline_canopy_area_ha",
      "baseline_canopy_pct_mapped_land",
      "cumulative_loss_area_ha_2001_2025",
      "gbif_is_synthetic",
      "gbif_eligible_records",
      "gbif_unique_species",
    ];
    const lines = [header.join(",")];
    for (const d of state.data.districts) {
      const m = getDistrictMeta(d.district_slug);
      const f = getForestSummary(d);
      lines.push(
        [
          d.district_slug,
          d.district,
          d.district_id,
          m.zone,
          d.forest_available,
          f ? f.canopy_threshold_percent : state.threshold,
          f ? f.baseline_canopy_area_ha : null,
          f ? f.baseline_canopy_percent_of_mapped_land : null,
          f ? f.cumulative_loss_area_ha_2001_2025 : null,
          d.gbif_is_synthetic,
          d.gbif.eligible_occurrence_records,
          d.gbif.unique_species_count,
        ]
          .map(csvCell)
          .join(",")
      );
    }
    triggerDownload(`odisha_districts_30_thr${state.threshold}.csv`, lines.join("\r\n"), "text/csv;charset=utf-8");
  }

  function exportJson() {
    triggerDownload("odisha_dashboard_bundle_export.json", JSON.stringify(state.data, null, 2), "application/json;charset=utf-8");
  }

  /* -------------------- Overlays: Spotlight, Command Palette, Help, Mobile, Tour -------------------- */
  function openSpotlight() {
    const mask = document.getElementById("spotlight-mask");
    const body = document.getElementById("spotlight-body");
    const d = state.bySlug.get(state.selectedSlug || "anugul");
    if (!mask || !body || !d) return;

    if (state.typeTimer) clearInterval(state.typeTimer);
    const meta = getDistrictMeta(d.district_slug);
    const f = getForestSummary(d);
    const appMeta = state.data?.metadata || {};
    const isStatewide = appMeta.forest_data_status === "statewide";
    const isSynthGbif = Boolean(appMeta.gbif_is_synthetic);
    const fullCopy = d.forest_available
      ? `${getDistrictName(d)} holds ${fmtNum(f.baseline_canopy_area_ha, 0, " ha")} (${fmtNum(f.baseline_canopy_percent_of_mapped_land, 2, "%")}) verified tree cover at >=${state.threshold}% threshold, with ${fmtNum(f.cumulative_loss_area_ha_2001_2025, 1, " ha")} canopy loss (2001–2025) and ${fmtNum(d.gbif.eligible_occurrence_records)} eligible ${isSynthGbif ? "GBIF demo" : "GBIF"} records (${fmtNum(d.gbif.unique_species_count)} species).`
      : `${getDistrictName(d)} belongs to the ${meta.zone} zone (${meta.note}). Hansen v1.13 forest processing is pending statewide expansion; the current GBIF dataset documents ${fmtNum(d.gbif.eligible_occurrence_records)} eligible occurrence records.`;

    body.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px">
        <div>
          <span class="badge-pill ${d.forest_available ? "accent" : "amber"}">
            <span class="status-dot ${d.forest_available ? "" : "pending"} soft-pulse" aria-hidden="true"></span>
            <span>${d.forest_available ? (isStatewide ? "Hansen Verified" : "Forest Pilot Real") : "Forest Pending"} · ${escapeHtml(meta.zone)}</span>
          </span>
          <h2 id="spot-title" class="font-display" style="margin:8px 0 4px;font-size:1.75rem">${escapeHtml(getDistrictName(d))} (${escapeHtml(d.district_id)})</h2>
        </div>
        <div style="display:flex;gap:6px">
          <button type="button" id="spot-prev" class="tool-btn icon-only" aria-label="Previous district">←</button>
          <button type="button" id="spot-next" class="tool-btn icon-only" aria-label="Next district">→</button>
          <button type="button" id="spot-close" class="tool-btn icon-only" aria-label="Close spotlight">✕</button>
        </div>
      </div>
      <p id="spot-type" style="min-height:44px;font-size:13.5px;line-height:1.55;margin:10px 0 14px"></p>

      <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:14px">
        <div class="mini-stat">
          <div class="mini-stat-label">Canopy (&gt;=${state.threshold}%)</div>
          <div class="mini-stat-val tnum" id="sp-area">—</div>
        </div>
        <div class="mini-stat">
          <div class="mini-stat-label">2001–25 Loss</div>
          <div class="mini-stat-val tnum ${f ? "text-clay" : ""}" id="sp-loss">—</div>
        </div>
        <div class="mini-stat">
          <div class="mini-stat-label">${isSynthGbif ? "GBIF (Demo)" : "GBIF Eligible"}</div>
          <div class="mini-stat-val tnum" id="sp-records">—</div>
        </div>
        <div class="mini-stat">
          <div class="mini-stat-label">${isSynthGbif ? "Species (Demo)" : "Unique Species"}</div>
          <div class="mini-stat-val tnum" id="sp-species">—</div>
        </div>
      </div>

      <div class="grid-2" style="align-items:center">
        <div class="surface-soft" style="padding:12px;display:flex;justify-content:center">${buildTaxonDonutSvg(d)}</div>
        <div class="surface-soft" style="padding:12px">${buildDistrictSparkSvg(d, { animateMotion: true })}</div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-top:14px">
        <span class="text-muted" style="font-size:11.5px">${d.forest_available ? "Forest metrics verified Hansen GFC v1.13" : "Forest pending raster run"} · ${isSynthGbif ? "GBIF values synthetic demo." : "GBIF values QC-filtered DwC-A (effort-dependent)."}</span>
        <div style="display:flex;gap:8px">
          <button type="button" id="spot-brief-btn" class="btn-secondary">Go to Brief ↓</button>
          <button type="button" id="spot-print-btn" class="btn-primary">Print Brief</button>
        </div>
      </div>
    `;

    mask.hidden = false;
    document.body.style.overflow = "hidden";

    /* Animate Spotlight 4 KPI numbers (keeping Pending non-interpolated) */
    if (f) {
      animateNumber(document.getElementById("sp-area"), f.baseline_canopy_percent_of_mapped_land, 2, "%", 780);
      animateNumber(document.getElementById("sp-loss"), f.cumulative_loss_area_ha_2001_2025, 1, " ha", 860);
    } else {
      document.getElementById("sp-area").textContent = L("pendingWord");
      document.getElementById("sp-loss").textContent = L("pendingWord");
    }
    animateNumber(document.getElementById("sp-records"), d.gbif.eligible_occurrence_records, 0, "", 900);
    animateNumber(document.getElementById("sp-species"), d.gbif.unique_species_count, 0, "", 960);

    /* Single-node typewriter with vertical pipe caret matching v9 */
    const tp = document.getElementById("spot-type");
    if (tp) {
      if (prefersReduced || !fullCopy) {
        tp.textContent = fullCopy;
      } else {
        const textNode = document.createTextNode("");
        const cursor = document.createElement("span");
        cursor.className = "cursor-blink";
        cursor.style.cssText = "background:transparent;width:auto;color:var(--accent);font-weight:700;margin-left:1px";
        cursor.textContent = "|";
        tp.append(textNode, cursor);
        let pos = 0;
        state.typeTimer = setInterval(() => {
          pos += 2;
          textNode.nodeValue = fullCopy.slice(0, pos);
          if (pos >= fullCopy.length) {
            clearInterval(state.typeTimer);
            state.typeTimer = null;
          }
        }, 16);
      }
    }

    document.getElementById("spot-close")?.addEventListener("click", closeSpotlight);
    document.getElementById("spot-prev")?.addEventListener("click", () => {
      cycleDistrict(-1);
      openSpotlight();
    });
    document.getElementById("spot-next")?.addEventListener("click", () => {
      cycleDistrict(1);
      openSpotlight();
    });
    document.getElementById("spot-brief-btn")?.addEventListener("click", () => {
      closeSpotlight();
      document.getElementById("detail")?.scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("spot-print-btn")?.addEventListener("click", () => window.print());
  }

  function closeSpotlight() {
    if (state.typeTimer) {
      clearInterval(state.typeTimer);
      state.typeTimer = null;
    }
    const mask = document.getElementById("spotlight-mask");
    if (mask) mask.hidden = true;
    document.body.style.overflow = "";
  }

  function openCmdPalette() {
    const mask = document.getElementById("cmd-palette-mask");
    const inp = document.getElementById("cmd-input");
    if (!mask || !inp) return;
    mask.hidden = false;
    inp.value = "";
    renderCmdResults("");
    setTimeout(() => inp.focus(), 20);
  }

  function closeCmdPalette() {
    const mask = document.getElementById("cmd-palette-mask");
    if (mask) mask.hidden = true;
  }

  function renderCmdResults(query) {
    const box = document.getElementById("cmd-results");
    if (!box) return;
    const q = query.trim().toLowerCase();
    const actions = [
      { label: "Action: Toggle Dark / Light Theme", sub: "Theme", run: () => applyTheme(state.theme === "dark" ? "light" : "dark") },
      { label: "Action: Switch Canopy Threshold (30% / 10%)", sub: "Forest", run: () => setThreshold(state.threshold === 30 ? 10 : 30) },
      { label: "Action: Toggle English / ଓଡ଼ିଆ Labels", sub: "Language", run: () => toggleLang() },
      { label: "Action: Export 30-District CSV", sub: "Export", run: () => exportCsv() },
      { label: "Action: Start Guided Tour", sub: "Guide", run: () => startTour() },
    ];
    const dists = state.data.districts.filter((d) => {
      if (!q) return true;
      const m = getDistrictMeta(d.district_slug);
      return d.district.toLowerCase().includes(q) || m.zone.toLowerCase().includes(q) || m.or.includes(q) || d.district_id.toLowerCase().includes(q);
    });
    const matchedActions = actions.filter((a) => !q || a.label.toLowerCase().includes(q));
    const matchedSpecies = SPECIES_DEF.filter((sp) => !q || sp.name.toLowerCase().includes(q) || sp.sci.toLowerCase().includes(q) || sp.nameOr.includes(q));

    const items = [
      ...matchedActions.map((a, idx) => `<button type="button" class="cmd-item" data-cmd-act="${idx}"><span>${escapeHtml(a.label)}</span><span class="kbd-hint">${escapeHtml(a.sub)}</span></button>`),
      ...matchedSpecies.map((sp) => `<button type="button" class="cmd-item" data-cmd-sp="${escapeHtml(sp.id)}">
        <span><strong>${escapeHtml(state.lang === "or" ? sp.nameOr : sp.name)}</strong> <span class="text-muted">(<em>${escapeHtml(sp.sci)}</em>)</span></span>
        <span class="badge-pill amber">Illustrative Fauna</span>
      </button>`),
      ...dists.slice(0, 12).map((d) => {
        const m = getDistrictMeta(d.district_slug);
        return `<button type="button" class="cmd-item" data-cmd-slug="${escapeHtml(d.district_slug)}">
          <span><strong>${escapeHtml(getDistrictName(d))}</strong> <span class="text-muted">(${escapeHtml(m.zone)})</span></span>
          <span class="badge-pill ${d.forest_available ? "accent" : "amber"}">${d.forest_available ? (state.data?.metadata?.forest_data_status === "statewide" ? "Verified" : "Pilot") : "Pending"}</span>
        </button>`;
      }),
    ];
    box.innerHTML = items.join("") || `<div class="text-muted" style="padding:14px;text-align:center">No matching district, species, or command.</div>`;

    box.querySelectorAll("[data-cmd-act]").forEach((btn) => {
      btn.addEventListener("click", () => {
        matchedActions[Number(btn.getAttribute("data-cmd-act"))].run();
        closeCmdPalette();
      });
    });
    box.querySelectorAll("[data-cmd-sp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.habitatSpecies = btn.getAttribute("data-cmd-sp");
        closeCmdPalette();
        renderMap();
        renderSpeciesGallery();
        document.getElementById("map")?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
      });
    });
    box.querySelectorAll("[data-cmd-slug]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectDistrict(btn.getAttribute("data-cmd-slug"), { ripple: true });
        closeCmdPalette();
        document.getElementById("map")?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
      });
    });
  }

  function renderHelpFaq() {
    const host = document.getElementById("help-faq-list");
    if (!host) return;
    const isStatewide = state.data?.metadata?.forest_data_status === "statewide";
    const faqs = [
      {
        q: isStatewide ? "How are forest cover and pixel area calculated?" : "Why are 28 districts hatched 'Pending'?",
        a: isStatewide
          ? "All 30 Survey of India district boundaries are clipped against native EPSG:4326 Hansen GFC 2025 v1.13 rasters using row-wise WGS84 ellipsoidal geodesic pixel areas and the mapped-land denominator (datamask == 1)."
          : "Only Anugul and Puri have validated pilot Hansen GFC 2025 v1.13 outputs generated so far. Remaining districts stay explicitly Pending instead of showing fabricated numbers or zeros.",
      },
      {
        q: "Why does the annual loss chart have two Y-axes?",
        a: `The ${isStatewide ? "30-district Statewide Sum" : "2-district Pilot Total"} (left green axis) is much larger than a single district; plotting the selected district on a separate color-coded right axis keeps both curves readable without distorting scale.`,
      },
      {
        q: "Why do urban/coastal districts like Khordha have far more GBIF records?",
        a: "GBIF is a presence-only compilation where eBird citizen-science checklists account for >90% of records. Higher counts reflect concentrated birding hotspots, roads, and universities — never higher intrinsic forest biodiversity.",
      },
      {
        q: "Why is there a dashed 2010–2011 break on the annual loss chart?",
        a: "Hansen GFC v1.13 reprocessed post-2011 observations (2011–2012 interval before Landsat 8 integration; Landsat 8 OLI from 2013; Landsat 9 from 2022), so pre-2011 vs post-2011 rates must be compared cautiously.",
      },
      {
        q: "Are the Species Gallery medallions live GBIF totals?",
        a: "No — the six illustrated wildlife medallions provide illustrative Odisha biome context and physiographic zone highlighting only.",
      },
      {
        q: "How do I print a 1-page district brief?",
        a: "Select any district and click 'Print 1-Page Brief' under District Brief. Print CSS hides menus/headers and formats the single district evidence card cleanly.",
      },
    ];
    host.innerHTML = faqs
      .map(
        (f, i) => `
      <div class="surface-soft" style="overflow:hidden">
        <button type="button" class="help-acc-btn" data-acc-idx="${i}" aria-expanded="false" style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 13px;text-align:left;font-weight:600;font-size:13px">
          <span>${escapeHtml(f.q)}</span>
          <svg class="acc-chev" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0;transition:transform 0.2s ease"><path d="m6 9 6 6 6-6"/></svg>
        </button>
        <div id="help-acc-body-${i}" hidden class="text-muted" style="padding:0 13px 12px;font-size:12.5px;line-height:1.5">${escapeHtml(f.a)}</div>
      </div>
    `
      )
      .join("");

    host.querySelectorAll(".help-acc-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = btn.getAttribute("data-acc-idx");
        const body = document.getElementById(`help-acc-body-${idx}`);
        const chev = btn.querySelector(".acc-chev");
        if (!body) return;
        const willOpen = body.hidden;
        body.hidden = !willOpen;
        btn.setAttribute("aria-expanded", String(willOpen));
        if (chev) chev.style.transform = willOpen ? "rotate(180deg)" : "";
        Snd.click();
      });
    });
  }

  function setDrawerOpen(drawerId, backdropId, open) {
    const d = document.getElementById(drawerId);
    const b = document.getElementById(backdropId);
    if (d) d.classList.toggle("open", open);
    if (b) b.hidden = !open;
  }

  const TOUR_STEPS = [
    { sel: "#overview h1", title: "1. Welcome to Odisha Explorer", desc: "Real 30-district Survey of India boundaries combined with Hansen GFC 2000–2025 v1.13 canopy metrics and QC-filtered GBIF occurrence data." },
    { sel: "#overview .kpi-grid", title: "2. Transparent Headline KPIs", desc: "Summarizes baseline canopy, 25-year stand-replacing loss, and QC-filtered GBIF occurrence counts alongside clear methodological caveats." },
    { sel: "#map-stage", title: "3. Real 30-District GIS Map", desc: "Drag to pan, scroll or tap +/- to zoom, and click any polygon to inspect metrics or launch its Spotlight." },
    { sel: "#year-player-box", title: "4. 2001–2025 Loss Animation", desc: "Scrub or press Play in Forest loss mode to animate canopy loss across 25 Landsat years." },
    { sel: "#loss-chart", title: "5. Thresholds & Dual-Axis Loss", desc: "Switch >=30% vs >=10% thresholds, inspect the aggregate curve (left axis) alongside the selected district (right axis), and note the 2010–11 GFC break." },
    { sel: "#scatter-chart", title: "6. Sampling Effort vs Richness", desc: "Inspect how documented species counts scale with GBIF occurrence effort across all 30 districts." },
    { sel: "#species-gallery", title: "7. Illustrated Wildlife Gallery", desc: "Explore Odisha’s six iconic fauna medallions and highlight their illustrative physiographic biome zones on the map." },
    { sel: "#detail", title: "8. District Brief & Print Layout", desc: "Inspect interactive district curves, quality-control notes, and trigger a clean 1-page print brief." },
    { sel: "#export-csv-btn", title: "9. Open Data Export & Provenance", desc: "Download the complete 30-district table with SHA-256 provenance and QC metadata as CSV or JSON." },
  ];

  let tourActive = false;

  function positionTour(stepIdx) {
    if (!tourActive) return;
    const t = TOUR_STEPS[stepIdx];
    const target = t && document.querySelector(t.sel);
    const hl = document.getElementById("tour-highlight");
    const pop = document.getElementById("tour-pop");
    const arrow = document.getElementById("tour-arrow");
    if (!target || !hl || !pop) return;

    const r = target.getBoundingClientRect();
    const pad = 8;
    const top = Math.max(70, r.top - pad);
    const bottom = Math.min(window.innerHeight - 12, r.bottom + pad);
    const left = Math.max(8, r.left - pad);
    const width = Math.min(window.innerWidth - 16, r.width + pad * 2);
    const height = Math.max(46, bottom - top);

    hl.style.left = `${left}px`;
    hl.style.top = `${top}px`;
    hl.style.width = `${width}px`;
    hl.style.height = `${height}px`;
    hl.hidden = false;

    pop.hidden = false;
    const popW = pop.offsetWidth || 340;
    const popH = pop.offsetHeight || 180;
    const popLeft = Math.max(12, Math.min(left + width / 2 - popW / 2, window.innerWidth - popW - 12));
    const placeBelow = window.innerHeight - (top + height) >= popH + 22 || top < popH + 22;

    if (placeBelow) {
      pop.style.top = `${Math.min(window.innerHeight - popH - 12, top + height + 14)}px`;
      if (arrow) {
        arrow.style.top = "-6px";
        arrow.style.bottom = "auto";
      }
    } else {
      pop.style.top = `${Math.max(74, top - popH - 14)}px`;
      if (arrow) {
        arrow.style.top = "auto";
        arrow.style.bottom = "-6px";
      }
    }
    pop.style.left = `${popLeft}px`;
    if (arrow) {
      arrow.style.left = `${Math.max(18, Math.min(left + width / 2 - popLeft - 6, popW - 30))}px`;
    }
  }

  function startTour(step = 0) {
    tourActive = true;
    state.tourIndex = Math.max(0, Math.min(TOUR_STEPS.length - 1, step));
    const t = TOUR_STEPS[state.tourIndex];
    const target = document.querySelector(t.sel);
    if (!target) {
      closeTour();
      return;
    }

    document.getElementById("tour-step-count").textContent = `Step ${state.tourIndex + 1} / ${TOUR_STEPS.length}`;
    document.getElementById("tour-title").textContent = t.title;
    document.getElementById("tour-desc").textContent = t.desc;
    const prog = document.getElementById("tour-progress");
    if (prog) prog.style.width = `${((state.tourIndex + 1) / TOUR_STEPS.length) * 100}%`;
    document.getElementById("tour-prev-btn").style.visibility = state.tourIndex === 0 ? "hidden" : "visible";
    document.getElementById("tour-next-btn").textContent = state.tourIndex === TOUR_STEPS.length - 1 ? "Finish ✓" : "Next →";

    target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "center" });
    clearTimeout(state._tourTimer);
    state._tourTimer = setTimeout(() => positionTour(state.tourIndex), prefersReduced ? 20 : 360);
  }

  function closeTour() {
    tourActive = false;
    clearTimeout(state._tourTimer);
    const hl = document.getElementById("tour-highlight");
    const pop = document.getElementById("tour-pop");
    if (hl) hl.hidden = true;
    if (pop) pop.hidden = true;
  }

  /* -------------------- State Mutators -------------------- */
  function selectDistrict(slug, opts = {}) {
    if (slug !== null && !state.bySlug.has(slug)) return;
    state.selectedSlug = slug;
    if (slug) {
      const feat = state.featBySlug.get(slug);
      if (opts.ripple && feat && feat._cx !== undefined) {
        triggerMapRipple(feat._cx, feat._cy);
      }
    }
    const jump = document.getElementById("quick-district-jump");
    if (jump) jump.value = slug || "";
    renderMap();
    renderActiveBar();
    renderCanopyRanking();
    renderLossChart();
    renderRichnessList();
    renderScatterPlot();
    renderDetailPanel();
    renderDistrictsTable();
    syncHash();
  }

  function cycleDistrict(delta) {
    const list = state.data.districts;
    const idx = list.findIndex((d) => d.district_slug === state.selectedSlug);
    const next = list[(idx + delta + list.length) % list.length];
    if (next) selectDistrict(next.district_slug, { ripple: true });
  }

  function setThreshold(thr) {
    state.threshold = thr === 10 ? 10 : 30;
    document.querySelectorAll("#threshold-toggle-group [data-threshold]").forEach((b) => {
      const active = Number(b.getAttribute("data-threshold")) === state.threshold;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    renderOverview(false);
    renderMap();
    renderActiveBar();
    renderForestSection();
    renderDetailPanel();
    renderDistrictsTable();
    syncHash();
  }

  function toggleLang() {
    state.lang = state.lang === "en" ? "or" : "en";
    applyTranslations();
    populateDistrictSelects();
    renderOverview(false);
    renderMap();
    renderActiveBar();
    renderForestSection();
    renderBioSection();
    renderDetailPanel();
    renderDistrictsTable();
    syncHash();
  }

  function setPlaying(shouldPlay) {
    state.playing = Boolean(shouldPlay);
    const ip = document.getElementById("icon-play");
    const ipa = document.getElementById("icon-pause");
    if (ip) ip.toggleAttribute("hidden", state.playing);
    if (ipa) ipa.toggleAttribute("hidden", !state.playing);
    if (state.playTimer) {
      clearInterval(state.playTimer);
      state.playTimer = null;
    }
    if (state.playing) {
      if (state.mapLayer !== "loss") setMapLayer("loss");
      state.playTimer = setInterval(() => {
        state.lossYear = state.lossYear >= 2025 ? 2001 : state.lossYear + 1;
        const sl = document.getElementById("year-slider");
        const ro = document.getElementById("year-readout");
        if (sl) sl.value = String(state.lossYear);
        if (ro) ro.textContent = toDisplayDigits(state.lossYear);
        renderMap();
      }, 480);
    }
  }

  function setMapLayer(layer) {
    state.mapLayer = layer;
    document.querySelectorAll("#map-mode-group [data-layer]").forEach((b) => {
      const active = b.getAttribute("data-layer") === layer;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    renderMap();
    syncHash();
  }

  /* -------------------- Event Wiring & Scroll Observers -------------------- */
  function wireEvents() {
    document.getElementById("theme-toggle")?.addEventListener("click", () => {
      Snd.click();
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    document.getElementById("sound-toggle")?.addEventListener("click", () => {
      setSound(!state.soundOn);
      if (state.soundOn) Snd.open();
    });

    document.getElementById("ribbon-clear")?.addEventListener("click", () => {
      Snd.click();
      selectDistrict(null);
    });
    document.getElementById("habitat-banner-clear")?.addEventListener("click", () => {
      state.habitatSpecies = null;
      Snd.click();
      renderMap();
      renderSpeciesGallery();
    });

    document.getElementById("lang-toggle")?.addEventListener("click", () => {
      Snd.click();
      toggleLang();
    });

    document.getElementById("quick-district-jump")?.addEventListener("change", (ev) => {
      Snd.select();
      selectDistrict(ev.target.value || null, { ripple: Boolean(ev.target.value) });
    });

    document.querySelectorAll("#map-mode-group [data-layer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Snd.click();
        setMapLayer(btn.getAttribute("data-layer"));
      });
    });

    document.querySelectorAll("#loss-unit-group [data-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Snd.click();
        state.lossUnit = btn.getAttribute("data-unit");
        document.querySelectorAll("#loss-unit-group [data-unit]").forEach((b) => {
          const a = b === btn;
          b.classList.toggle("active", a);
          b.setAttribute("aria-pressed", String(a));
        });
        renderMap();
      });
    });

    document.querySelectorAll("#zone-pills [data-zone]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Snd.click();
        state.zoneFilter = btn.getAttribute("data-zone");
        document.querySelectorAll("#zone-pills [data-zone]").forEach((b) => {
          const a = b === btn;
          b.classList.toggle("active", a);
          b.setAttribute("aria-pressed", String(a));
        });
        renderMap();
        syncHash();
      });
    });

    document.getElementById("zoom-in")?.addEventListener("click", () => {
      state.pan.k = Math.min(3.5, state.pan.k + 0.35);
      applyMapTransform();
    });
    document.getElementById("zoom-out")?.addEventListener("click", () => {
      state.pan.k = Math.max(1, state.pan.k - 0.35);
      if (state.pan.k <= 1.01) { state.pan.k = 1; state.pan.tx = 0; state.pan.ty = 0; }
      applyMapTransform();
    });
    document.getElementById("zoom-reset")?.addEventListener("click", () => {
      state.pan = { k: 1, tx: 0, ty: 0 };
      applyMapTransform();
    });

    document.getElementById("year-slider")?.addEventListener("input", (ev) => {
      setPlaying(false);
      state.lossYear = Number(ev.target.value);
      const ro = document.getElementById("year-readout");
      if (ro) ro.textContent = toDisplayDigits(state.lossYear);
      if (state.mapLayer !== "loss") setMapLayer("loss");
      else renderMap();
      syncHash();
    });

    document.getElementById("play-btn")?.addEventListener("click", () => {
      Snd.click();
      setPlaying(!state.playing);
    });

    document.querySelectorAll("#threshold-toggle-group [data-threshold]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Snd.click();
        setThreshold(Number(btn.getAttribute("data-threshold")));
      });
    });

    document.querySelectorAll("#loss-range-group [data-range]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Snd.click();
        state.lossRange = btn.getAttribute("data-range");
        document.querySelectorAll("#loss-range-group [data-range]").forEach((b) => {
          const a = b === btn;
          b.classList.toggle("active", a);
          b.setAttribute("aria-pressed", String(a));
        });
        renderLossChart();
      });
    });

    document.getElementById("toggle-ma")?.addEventListener("change", (ev) => {
      state.showMa = ev.target.checked;
      renderLossChart();
    });

    document.getElementById("compare-a")?.addEventListener("change", (ev) => {
      state.compareA = ev.target.value;
      renderCompare();
    });
    document.getElementById("compare-b")?.addEventListener("change", (ev) => {
      state.compareB = ev.target.value;
      renderCompare();
    });
    document.getElementById("compare-swap")?.addEventListener("click", () => {
      Snd.click();
      [state.compareA, state.compareB] = [state.compareB, state.compareA];
      document.getElementById("compare-a").value = state.compareA;
      document.getElementById("compare-b").value = state.compareB;
      renderCompare();
    });

    document.getElementById("richness-search")?.addEventListener("input", renderRichnessList);
    document.getElementById("table-search")?.addEventListener("input", renderDistrictsTable);
    document.getElementById("table-filter")?.addEventListener("change", renderDistrictsTable);

    document.querySelectorAll("#detail [data-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Snd.select();
        selectDistrict(btn.getAttribute("data-pick"), { ripple: true });
      });
    });

    document.getElementById("detail-compare-btn")?.addEventListener("click", () => {
      if (!state.selectedSlug) return;
      state.compareA = state.selectedSlug;
      document.getElementById("compare-a").value = state.compareA;
      renderCompare();
      document.getElementById("compare-chart")?.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    ["hero-spotlight-btn", "bar-spotlight-btn", "detail-spotlight-btn"].forEach((id) => {
      document.getElementById(id)?.addEventListener("click", () => {
        Snd.open();
        openSpotlight();
      });
    });

    document.getElementById("bar-detail-btn")?.addEventListener("click", () => {
      document.getElementById("detail")?.scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("detail-print-btn")?.addEventListener("click", () => window.print());
    document.getElementById("export-csv-btn")?.addEventListener("click", exportCsv);
    document.getElementById("export-json-btn")?.addEventListener("click", exportJson);

    document.getElementById("cmd-open-btn")?.addEventListener("click", openCmdPalette);
    document.getElementById("cmd-close-btn")?.addEventListener("click", closeCmdPalette);
    document.getElementById("cmd-input")?.addEventListener("input", (ev) => renderCmdResults(ev.target.value));
    document.getElementById("cmd-palette-mask")?.addEventListener("click", (ev) => {
      if (ev.target.id === "cmd-palette-mask") closeCmdPalette();
    });
    document.getElementById("spotlight-mask")?.addEventListener("click", (ev) => {
      if (ev.target.id === "spotlight-mask") closeSpotlight();
    });

    const openHelp = () => setDrawerOpen("help-drawer", "help-backdrop", true);
    const closeHelp = () => setDrawerOpen("help-drawer", "help-backdrop", false);
    document.getElementById("help-open-btn")?.addEventListener("click", openHelp);
    document.getElementById("hero-help-btn")?.addEventListener("click", openHelp);
    document.getElementById("help-close-btn")?.addEventListener("click", closeHelp);
    document.getElementById("help-backdrop")?.addEventListener("click", closeHelp);

    const openMobile = () => setDrawerOpen("mobile-nav-drawer", "mobile-nav-backdrop", true);
    const closeMobile = () => setDrawerOpen("mobile-nav-drawer", "mobile-nav-backdrop", false);
    document.getElementById("mobile-nav-btn")?.addEventListener("click", openMobile);
    document.getElementById("mobile-nav-close")?.addEventListener("click", closeMobile);
    document.getElementById("mobile-nav-backdrop")?.addEventListener("click", closeMobile);
    document.querySelectorAll("[data-mobile-close]").forEach((a) => a.addEventListener("click", closeMobile));
    document.getElementById("mobile-search-trigger")?.addEventListener("click", () => {
      closeMobile();
      openCmdPalette();
    });
    document.getElementById("mobile-tour-trigger")?.addEventListener("click", () => {
      closeMobile();
      startTour(0);
    });

    ["tour-start-btn", "hero-tour-btn"].forEach((id) => {
      document.getElementById(id)?.addEventListener("click", () => {
        Snd.open();
        startTour(0);
      });
    });
    document.getElementById("tour-close-btn")?.addEventListener("click", closeTour);
    document.getElementById("tour-prev-btn")?.addEventListener("click", () => {
      Snd.step();
      startTour(state.tourIndex - 1);
    });
    document.getElementById("tour-next-btn")?.addEventListener("click", () => {
      Snd.step();
      if (state.tourIndex >= TOUR_STEPS.length - 1) closeTour();
      else startTour(state.tourIndex + 1);
    });

    window.addEventListener("keydown", (ev) => {
      const tag = (document.activeElement?.tagName || "").toUpperCase();
      const inInput = tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA";
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") {
        ev.preventDefault();
        openCmdPalette();
        return;
      }
      if (ev.key === "Escape") {
        closeSpotlight();
        closeCmdPalette();
        closeHelp();
        closeMobile();
        closeTour();
        return;
      }
      if (tourActive) {
        if (ev.key === "ArrowRight") {
          ev.preventDefault();
          Snd.step();
          if (state.tourIndex >= TOUR_STEPS.length - 1) closeTour();
          else startTour(state.tourIndex + 1);
          return;
        }
        if (ev.key === "ArrowLeft") {
          ev.preventDefault();
          if (state.tourIndex > 0) {
            Snd.step();
            startTour(state.tourIndex - 1);
          }
          return;
        }
      }
      if (inInput) return;
      if (ev.key === "/") {
        ev.preventDefault();
        openCmdPalette();
      } else if (ev.key === "?") {
        openHelp();
      } else if (ev.key.toLowerCase() === "s") {
        openSpotlight();
      } else if (ev.key === "[") {
        cycleDistrict(-1);
      } else if (ev.key === "]") {
        cycleDistrict(1);
      }
    });

    window.addEventListener(
      "scroll",
      () => {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, (window.scrollY / docH) * 100) : 0;
        document.documentElement.style.setProperty("--scroll-pct", `${pct.toFixed(1)}%`);
        const bar = document.getElementById("active-district-bar");
        if (bar) bar.classList.toggle("bar-hidden", !state.selectedSlug || window.scrollY < 320);
        if (tourActive) positionTour(state.tourIndex);
      },
      { passive: true }
    );
    window.addEventListener("resize", () => {
      if (tourActive) positionTour(state.tourIndex);
    });

    /* Scroll reveal & section spy */
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const ro = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) e.target.classList.add("in");
          });
        },
        { threshold: 0.06 }
      );
      reveals.forEach((el) => ro.observe(el));

      const sections = ["overview", "map", "forest", "biodiversity", "species-gallery", "detail", "methodology"];
      const spy = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              const id = e.target.id;
              document.querySelectorAll(".nav-link").forEach((a) => a.classList.toggle("active", a.getAttribute("data-nav") === id));
            }
          }
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((id) => {
        const s = document.getElementById(id);
        if (s) spy.observe(s);
      });
    } else {
      reveals.forEach((el) => el.classList.add("in"));
    }
  }

  /* -------------------- Bootstrap -------------------- */
  async function boot() {
    try {
      const [dataRes, geoRes] = await Promise.all([fetch(DATA_URL), fetch(GEOJSON_URL)]);
      if (!dataRes.ok || !geoRes.ok) {
        throw new Error(`HTTP load failed (${dataRes.status} / ${geoRes.status})`);
      }
      state.data = await dataRes.json();
      state.geojson = await geoRes.json();
      state.data.districts.forEach((d) => state.bySlug.set(d.district_slug, d));
      state.geojson.features.forEach((f) => state.featBySlug.set(f.properties.district_slug, f));

      restoreFromHash();
      setSound(state.soundOn);
      applyTranslations();
      populateDistrictSelects();
      initMap();
      renderHelpFaq();
      wireEvents();

      /* Sync initial UI control states with restored state */
      const maBox = document.getElementById("toggle-ma");
      if (maBox) maBox.checked = state.showMa;
      setThreshold(state.threshold);
      setMapLayer(state.mapLayer);
      document.getElementById("year-slider").value = String(state.lossYear);
      document.getElementById("year-readout").textContent = toDisplayDigits(state.lossYear);
      document.querySelectorAll("#zone-pills [data-zone]").forEach((b) => {
        const a = b.getAttribute("data-zone") === state.zoneFilter;
        b.classList.toggle("active", a);
        b.setAttribute("aria-pressed", String(a));
      });

      renderOverview(true);
      renderActiveBar();
      renderForestSection();
      renderBioSection();
      renderDetailPanel();
      renderMethodology();
      selectDistrict(state.selectedSlug);
    } catch (err) {
      const main = document.querySelector("main");
      if (main) {
        main.innerHTML = `<div class="page-wrap" style="padding:48px 24px"><div class="callout-warn"><strong>Dashboard failed to load local JSON/GeoJSON data.</strong> Start a local HTTP server from the repository root (e.g. <code class="font-mono">python -m http.server 8765</code>) and open <code class="font-mono">/dashboard/</code>. Error: ${escapeHtml(err.message)}</div></div>`;
      }
    }
  }

  document.addEventListener("DOMContentLoaded", boot);
})();
