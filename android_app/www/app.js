(function () {
  'use strict';

  const GITHUB_REPO = 'thakoralpesh3/retrostream';
  let APP_VERSION = '1.2.5';
  let APP_VERSION_CODE = 8;
  let APP_VARIANT = 'smartphone';
  try {
    if (window.RetroNative && typeof window.RetroNative.getAppInfo === 'function') {
      const info = JSON.parse(window.RetroNative.getAppInfo() || '{}');
      if (info.versionName) APP_VERSION = info.versionName;
      if (info.versionCode) APP_VERSION_CODE = Number(info.versionCode) || APP_VERSION_CODE;
      if (info.variant) APP_VARIANT = info.variant;
    }
  } catch (e) {}

  if (APP_VARIANT === 'android-tv' || /TV|BRAVIA|AFT|ADT|MIBOX|SHIELD/i.test(navigator.userAgent || '')) {
    APP_VARIANT = 'android-tv';
    document.body.classList.add('is-tv-mode');
  }

  // Offline Feather SVG helper so icons render without external CDN
  const FEATHER_PATHS = {
    home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
    tv: '<rect x="2" y="7" width="20" height="15" rx="2" ry="2"/><polyline points="17 2 12 7 7 2"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    film: '<rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/>',
    smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    map: '<polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    video: '<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>',
    heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    'arrow-left': '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    'arrow-up': '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
    'chevron-left': '<polyline points="15 18 9 12 15 6"/>',
    'chevron-right': '<polyline points="9 18 15 12 9 6"/>',
    play: '<polygon points="5 3 19 12 5 21 5 3"/>',
    'play-circle': '<circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    loader: '<line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/>',
    'trending-up': '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
    'rotate-ccw': '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    'refresh-cw': '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    maximize: '<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',
    minimize: '<path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/>',
  };

  window.feather = {
    replace: function () {
      const nodes = document.querySelectorAll('i[data-feather]');
      for (let i = 0; i < nodes.length; i++) {
        const el = nodes[i];
        const name = el.getAttribute('data-feather');
        const paths = FEATHER_PATHS[name];
        if (!paths) continue;
        const cls = el.getAttribute('class') || 'w-4 h-4';
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('fill', 'none');
        svg.setAttribute('stroke', 'currentColor');
        svg.setAttribute('stroke-width', '2');
        svg.setAttribute('stroke-linecap', 'round');
        svg.setAttribute('stroke-linejoin', 'round');
        svg.setAttribute('aria-hidden', 'true');
        svg.setAttribute('class', cls);
        svg.innerHTML = paths;
        el.replaceWith(svg);
      }
    },
  };

  // Exact RetroStream categories from retrostream.gt.tc
  const categories = [
    { name: 'Home', icon: 'home', collection: '' },
    { name: 'Devotional & Epics', icon: 'sun', collection: 'classic_tv' },
    { name: 'TV Serials', icon: 'tv', collection: 'classic_tv' },
    { name: 'Hindi Classics', icon: 'compass', collection: 'feature_films' },
    { name: 'World Cinema', icon: 'globe', collection: 'feature_films' },
    { name: 'Movies', icon: 'film', collection: 'feature_films' },
    { name: 'Animation', icon: 'smile', collection: 'animationandcartoons' },
    { name: 'Mystery & Noir', icon: 'eye', collection: 'feature_films' },
    { name: 'Westerns', icon: 'map', collection: 'feature_films' },
    { name: 'Sci-Fi & Cult', icon: 'zap', collection: 'SciFi_Horror' },
    { name: 'Silent Era', icon: 'video', collection: 'silent_films' },
    { name: 'My List', icon: 'heart', collection: '_watchlist' },
  ];

  // Curated Archive.org seeds verified live with MP4 streams
  const CURATED_ARCHIVE_SEEDS = [
    {
      identifier: 'mahabharat-1988-tv-series',
      title: 'Mahabharat (1988 TV Series)',
      description: 'The complete 94-episode epic directed by B.R. Chopra, depicting the dynastic struggle and the battle of Kurukshetra. Experience the revered Indian television serial restored from archival preservation reels.',
      year: '1988',
      downloads: 852000,
      collection: 'classic_tv',
      genre: 'serial',
      language: 'Hindi',
      isDevotional: true,
      subject: 'Mahabharat; B.R. Chopra; Indian Epic; TV Serial; Mythology; Devotional; Hindi',
    },
    {
      identifier: 'RajaHarishchandra1913',
      title: 'Raja Harishchandra (1913)',
      description: "Dadasaheb Phalke's historic landmark film based on the noble king from Indian mythology who never compromised on truth. Regarded as India's first full-length feature film.",
      year: '1913',
      downloads: 620000,
      collection: 'silent_films',
      genre: 'devotional',
      language: 'Hindi',
      isDevotional: true,
      subject: 'Raja Harishchandra; Dadasaheb Phalke; Indian Cinema; Mythology; Silent Film; Devotional',
    },
    {
      identifier: 'dli.ramayan.ep.01',
      title: 'Ramayan (1987) - Episode 1: Birth of Lord Ram',
      description: "Ramanand Sagar's immortal devotional television masterpiece chronicling the Ramayana. Episode 1 depicts the divine birth and childhood of Lord Rama in Ayodhya.",
      year: '1987',
      downloads: 910000,
      collection: 'classic_tv',
      genre: 'devotional',
      language: 'Hindi',
      isDevotional: true,
      subject: 'Ramayan; Ramanand Sagar; Lord Ram; Devotional; TV Serial; Hindi; Indian Epic',
    },
    {
      identifier: 'BattleshipPotemkin',
      title: 'Battleship Potemkin (1925)',
      description: "Sergei Eisenstein's world cinema masterpiece famed for its revolutionary montage theory and the immortal Odessa Steps sequence during the 1905 Russian uprising.",
      year: '1925',
      downloads: 2420000,
      collection: 'silent_films',
      genre: 'world',
      language: 'Russian',
      subject: 'Battleship Potemkin; Sergei Eisenstein; Russian Cinema; Soviet Montage; Silent Classic',
    },
    {
      identifier: 'TheCabinetOfDr.Caligari1920FULLMOVIE',
      title: 'The Cabinet of Dr. Caligari (1920)',
      description: "Robert Wiene's quintessential German Expressionist psychological horror film featuring twisted, distorted sets and the somnambulist Cesare.",
      year: '1920',
      downloads: 1850000,
      collection: 'silent_films',
      genre: 'world',
      language: 'German',
      subject: 'German Expressionism; Dr Caligari; Horror; Silent Classic; World Cinema',
    },
    {
      identifier: 'm.-1931',
      title: 'M (1931) - Fritz Lang',
      description: "Fritz Lang's revolutionary early German sound thriller starring Peter Lorre as a child murderer hunted down by both the police and the criminal underworld of Berlin.",
      year: '1931',
      downloads: 1680000,
      collection: 'feature_films',
      genre: 'world',
      language: 'German',
      subject: 'Fritz Lang; Peter Lorre; German Cinema; Film Noir; Crime Thriller; World Classic',
    },
    {
      identifier: 'flash_gordon1',
      title: 'Flash Gordon Conquers the Universe (1940)',
      description: 'The classic serialized space opera adventure starring Buster Crabbe as Flash Gordon battling Ming the Merciless across the planet Mongo.',
      year: '1940',
      downloads: 890000,
      collection: 'classic_tv',
      genre: 'serial',
      language: 'English',
      subject: 'Flash Gordon; Buster Crabbe; Serial; Cliffhanger; Sci-Fi; Adventure',
    },
    {
      identifier: 'Night.Of.The.Living.Dead_1080p',
      title: 'Night of the Living Dead',
      description: "George A. Romero's 1968 landmark horror film where radiation from a fallen satellite causes the recently deceased to rise as flesh-eating ghouls.",
      year: '1968',
      downloads: 3840000,
      collection: 'SciFi_Horror',
      genre: 'horror',
      language: 'English',
      subject: 'Horror; Sci-Fi; Cult Classic; Zombie; Romero',
    },
    {
      identifier: 'charade-1963-cary-grant-audrey-hepburn-comedy-mystery-romance-thriller-full-movie',
      title: 'Charade (1963)',
      description: 'Regina Lampert falls for the charming Peter Joshua in Paris, only to find three men pursuing a fortune her late husband stole. Starring Cary Grant and Audrey Hepburn.',
      year: '1963',
      downloads: 1980000,
      collection: 'feature_films',
      genre: 'mystery',
      language: 'English',
      subject: 'Mystery; Romance; Cary Grant; Audrey Hepburn; French Setting; Thriller',
    },
    {
      identifier: 'metropolis-1927-english-titles',
      title: 'Metropolis (1927)',
      description: "Fritz Lang's pioneering German expressionist science-fiction masterpiece depicting a dystopian future where workers and city planners clash.",
      year: '1927',
      downloads: 1420000,
      collection: 'silent_films',
      genre: 'world',
      language: 'German',
      subject: 'Sci-Fi; German Expressionism; Fritz Lang; Silent Cinema; World Cinema',
    },
    {
      identifier: '774-plan-9-from-outer-space',
      title: 'Plan 9 from Outer Space',
      description: "Ed Wood's legendary vintage cult sci-fi picture where extraterrestrials implement a plot to resurrect earth's dead to halt human nuclear development.",
      year: '1959',
      downloads: 1120000,
      collection: 'SciFi_Horror',
      genre: 'scifi',
      language: 'English',
      subject: 'Sci-Fi; Ed Wood; Bela Lugosi; B-Movie; Cult Classic',
    },
    {
      identifier: 'superman_1941',
      title: 'Superman: The Mad Scientist (1941)',
      description: 'The Academy Award-nominated debut animated short from Fleischer Studios introducing the Man of Steel in dazzling Technicolor animation.',
      year: '1941',
      downloads: 980000,
      collection: 'animationandcartoons',
      genre: 'animation',
      language: 'English',
      subject: 'Animation; Superman; Fleischer Studios; Golden Age',
    },
    {
      identifier: 'secret_weapon',
      title: 'Sherlock Holmes and the Secret Weapon (1942)',
      description: 'Sherlock Holmes and Dr. Watson protect a revolutionary bombsight inventor from Moriarty, starring Basil Rathbone and Nigel Bruce.',
      year: '1942',
      downloads: 870000,
      collection: 'feature_films',
      genre: 'serial',
      language: 'English',
      subject: 'Sherlock Holmes; Basil Rathbone; Mystery; Detective; Crime; Episodic Serial',
    },
    {
      identifier: 'ATripToTheMoonGeorgeMelies',
      title: 'A Trip to the Moon (Le Voyage dans la Lune)',
      description: "Georges Méliès' historic 1902 French adventure film following astronomy explorers who travel to the Moon in a cannon-propelled capsule.",
      year: '1902',
      downloads: 1650000,
      collection: 'silent_films',
      genre: 'world',
      language: 'French',
      subject: 'Silent Cinema; Georges Melies; Science Fiction; French Classic; World Cinema',
    },
    {
      identifier: 'Popeye_forPresident',
      title: 'Popeye for President (1956)',
      description: 'Classic Fleischer/Famous Studios Popeye cartoon where Popeye and Bluto campaign head-to-head for Olive Oyl’s vote.',
      year: '1956',
      downloads: 790000,
      collection: 'animationandcartoons',
      genre: 'animation',
      language: 'English',
      subject: 'Popeye; Cartoon; Animation; Fleischer; Color Classic',
    },
    {
      identifier: 'The_General_Buster_Keaton',
      title: 'The General (1926)',
      description: "Buster Keaton's comedy epic set during the American Civil War, famed for its breathtaking train chases, stunt craft, and deadpan timing.",
      year: '1926',
      downloads: 910000,
      collection: 'silent_films',
      genre: 'comedy',
      language: 'Silent',
      subject: 'Buster Keaton; Comedy; Silent Era; Locomotive; Adventure',
    },
    {
      identifier: 'his_girl_friday',
      title: 'His Girl Friday (1940)',
      description: "Howard Hawks' fast-talking screwball comedy starring Cary Grant and Rosalind Russell covering a breaking headline execution.",
      year: '1940',
      downloads: 1450000,
      collection: 'feature_films',
      genre: 'comedy',
      language: 'English',
      subject: 'Comedy; Cary Grant; Howard Hawks; Screwball; Journalism',
    },
    {
      identifier: 'carnival_of_souls',
      title: 'Carnival of Souls (1962)',
      description: 'A sole survivor of a tragic river car plunge moves to Utah to play church organ, only to be haunted by a phantom man and drawn to an abandoned pavilion.',
      year: '1962',
      downloads: 1340000,
      collection: 'SciFi_Horror',
      genre: 'horror',
      language: 'English',
      subject: 'Psychological Horror; Indie Classic; Cult; Herk Harvey',
    },
    {
      identifier: 'nosferatu_1922',
      title: 'Nosferatu: A Symphony of Horror (1922)',
      description: "F.W. Murnau's eerie unauthorized adaptation of Bram Stoker's Dracula, starring Max Schreck as the haunting Count Orlok.",
      year: '1922',
      downloads: 2100000,
      collection: 'silent_films',
      genre: 'world',
      language: 'German',
      subject: 'Murnau; Vampire; German Expressionism; Horror; Dracula; World Cinema',
    },
    {
      identifier: 'the_phantom_of_the_opera_1925',
      title: 'The Phantom of the Opera (1925)',
      description: "Lon Chaney portrays the disfigured Phantom haunting the Paris Opera House in Universal's classic silent horror adaptation.",
      year: '1925',
      downloads: 820000,
      collection: 'silent_films',
      genre: 'horror',
      language: 'Silent',
      subject: 'Lon Chaney; Silent Horror; Opera; Universal Classics',
    },
    {
      identifier: 'bb_snow_white',
      title: 'Betty Boop in Snow-White (1933)',
      description: 'Fleischer Studios masterpiece featuring Cab Calloway performing St. James Infirmary Blues in surreal vintage rotoscope animation.',
      year: '1933',
      downloads: 940000,
      collection: 'animationandcartoons',
      genre: 'animation',
      language: 'English',
      subject: 'Betty Boop; Cab Calloway; Jazz; Animation; Fleischer',
    },
    {
      identifier: 'The_Little_Shop_of_Horrors.mpeg',
      title: 'The Little Shop of Horrors (1960)',
      description: "Roger Corman's cult black comedy regarding a meek florist assistant who raises a blood-drinking carnivorous plant.",
      year: '1960',
      downloads: 1220000,
      collection: 'SciFi_Horror',
      genre: 'scifi',
      language: 'English',
      subject: 'Comedy Horror; Roger Corman; Jack Nicholson; Cult Cinema',
    },
    {
      identifier: 'angel_and_the_badman',
      title: 'Angel and the Badman (1947)',
      description: 'John Wayne stars as an injured gunslinger nursed back to health by a Quaker family, forcing him to choose between the path of peace and his outlaw past.',
      year: '1947',
      downloads: 1150000,
      collection: 'feature_films',
      genre: 'western',
      language: 'English',
      subject: 'Western; John Wayne; Gunslinger; Romance; Frontier',
    },
    {
      identifier: 'house_on_haunted_hill_ipod',
      title: 'House on Haunted Hill (1959)',
      description: 'William Castle eerie thriller starring Vincent Price as eccentric millionaire Frederick Loren, offering $10,000 to five guests if they survive a night in a haunted house.',
      year: '1959',
      downloads: 1720000,
      collection: 'SciFi_Horror',
      genre: 'horror',
      language: 'English',
      subject: 'Vincent Price; William Castle; Haunted House; Horror; Thriller',
    },
    {
      identifier: 'the-gold-rush-film-1925',
      title: 'The Gold Rush (1925)',
      description: "Charlie Chaplin's iconic comedy following the Little Tramp seeking fortune in the Klondike gold fields, featuring the legendary roll dance and boot feast.",
      year: '1925',
      downloads: 1390000,
      collection: 'silent_films',
      genre: 'comedy',
      language: 'Silent',
      subject: 'Charlie Chaplin; Silent Comedy; Little Tramp; Klondike; Gold Rush',
    },
    {
      identifier: 'LesVoyagesDeGulliver1939',
      title: "Gulliver's Travels (1939)",
      description: "Fleischer Studios' magnificent full-length Technicolor animated feature adaptation of Jonathan Swift's immortal classic tale of Lilliput.",
      year: '1939',
      downloads: 1280000,
      collection: 'animationandcartoons',
      genre: 'animation',
      language: 'English',
      subject: 'Gullivers Travels; Fleischer Studios; Technicolor; Classic Animation',
    },
    {
      identifier: 'Santa_Fe_Trail_movie',
      title: 'Santa Fe Trail (1940)',
      description: 'Errol Flynn and Ronald Reagan star as West Point graduates assigned to Fort Leavenworth, facing the conflict leading into the American frontier.',
      year: '1940',
      downloads: 930000,
      collection: 'feature_films',
      genre: 'western',
      language: 'English',
      subject: 'Western; Errol Flynn; Ronald Reagan; Frontier; Adventure',
    },
    {
      identifier: 'doa-1950_202506',
      title: 'D.O.A. (1950)',
      description: "Rudolph Maté's relentless film noir masterpiece following an accountant who has been poisoned with a lethal toxin and has only 24 hours to find his murderer.",
      year: '1950',
      downloads: 1610000,
      collection: 'feature_films',
      genre: 'mystery',
      language: 'English',
      subject: 'Film Noir; Mystery; Thriller; Detective; Classic Cinema',
    },
  ];

  let currentCategory = 'Home';
  let currentSearch = '';
  let globalItems = [...CURATED_ARCHIVE_SEEDS];
  let isKidsMode = true;
  let watchlist = [];
  let continueWatchingList = [];
  let searchFilterMode = 'all';

  let activeIdentifier = null;
  let activeEpisodesList = [];
  let currentEpisodeIndex = 0;
  let playerMode = 'direct';
  let isPseudoFullscreen = false;
  let updateDownloadUrl = '';

  const memoryCache = new Map();
  const metadataCache = new Map();
  let currentController = null;
  let debounceTimer = null;

  let desktopCatContainer, mobileCatContainer, billboardHero, ottRailsFeed;
  let filterBar, gridViewSection, mediaGrid, gridTitle;
  let mainSearchInput, detailsSearchInput, mainSuggestions, detailsSuggestions;
  let mainClearBtn, detailsClearBtn, homeView, detailsView, mainFooter;
  let detailsHeaderTitle, detailsPlayerContainer, detailsMetaContainer;
  let episodeControlsBody, episodeSelectDropdown, prevEpBtn, nextEpBtn, episodeCountBadge, hotstarCardsContainer;

  const SVG_FALLBACK =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600" viewBox="0 0 400 600" fill="#0f172a">' +
        '<rect width="400" height="600" fill="#0f172a"/>' +
        '<rect x="12" y="12" width="376" height="576" fill="none" stroke="#1e293b" stroke-width="4" rx="12"/>' +
        '<polygon points="160,240 260,300 160,360" fill="#dc2626" opacity="0.65"/>' +
        '<text x="50%" y="68%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="24" fill="#94a3b8">RETROSTREAM</text>' +
        '</svg>'
    );

  window.handleImageError = function (img) {
    if (img.src !== SVG_FALLBACK) {
      img.onerror = null;
      img.src = SVG_FALLBACK;
    }
  };

  function cleanText(text) {
    if (!text) return '';
    const str = Array.isArray(text) ? text[0] : String(text);
    return str
      .replace(/<[^>]+>/g, '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function toSafeStr(val) {
    if (!val) return '';
    if (Array.isArray(val)) return val.map(String).join(' ').toLowerCase();
    return String(val).toLowerCase();
  }

  function escapeAttribute(str) {
    if (!str) return '';
    return String(str).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;');
  }

  function extractSignificantKeywords(title) {
    if (!title) return ['classic'];
    const stopWords = new Set([
      'the', 'a', 'an', 'and', 'or', 'of', 'in', 'on', 'at', 'to', 'for', 'with', 'from', 'by', 'is', 'it',
      'part', 'ep', 'episode', 'series', 'season', 'vol', 'volume', 'full', 'movie', 'complete', 'restored', 'version', 'edition',
    ]);
    const rawTokens = String(title)
      .replace(/[^\w\s]/g, ' ')
      .toLowerCase()
      .split(/\s+/)
      .filter((w) => w.length > 2 && !stopWords.has(w) && !/^\d+$/.test(w));
    return rawTokens.length > 0 ? rawTokens.slice(0, 4) : [String(title).split(/\s+/)[0] || 'classic'];
  }

  function calculateSearchRelevance(item, query) {
    if (!query) return 0;
    const qLower = query.toLowerCase().trim();
    const tokens = qLower.split(/\s+/).filter(Boolean);
    const titleLower = toSafeStr(item.title);
    const subjectLower = toSafeStr(item.subject);
    const descLower = toSafeStr(item.description);
    const genreLower = toSafeStr(item.genre);
    const langLower = toSafeStr(item.language);

    let score = 0;
    if (titleLower === qLower) score += 200;
    else if (titleLower.startsWith(qLower)) score += 140;
    else if (titleLower.includes(qLower)) score += 100;

    let tokensInTitle = 0;
    tokens.forEach((t) => {
      if (titleLower.includes(t)) {
        score += 35;
        tokensInTitle++;
      }
    });
    if (tokensInTitle === tokens.length && tokens.length > 1) score += 60;

    tokens.forEach((t) => {
      if (subjectLower.includes(t)) score += 25;
      if (genreLower.includes(t)) score += 30;
      if (langLower.includes(t)) score += 20;
      if (descLower.includes(t)) score += 8;
    });
    return score;
  }

  function getSearchMatchReason(item, query) {
    if (!query) return null;
    const qLower = query.toLowerCase().trim();
    const tokens = qLower.split(/\s+/).filter(Boolean);
    const titleLower = toSafeStr(item.title);
    const subjectLower = toSafeStr(item.subject);
    const genreLower = toSafeStr(item.genre);

    if (titleLower === qLower) return { label: 'Exact Title', type: 'exact' };
    if (titleLower.includes(qLower) || tokens.every((t) => titleLower.includes(t))) return { label: 'Title Match', type: 'title' };
    if (tokens.some((t) => titleLower.includes(t))) return { label: 'Partial Title', type: 'title' };
    if (tokens.some((t) => genreLower.includes(t) || subjectLower.includes(t))) return { label: 'Topic / Cast', type: 'topic' };
    return { label: 'Archive Record', type: 'other' };
  }

  // --- AUTO UPDATE CHECKING ---
  function compareVersions(a, b) {
    const pa = String(a || '0').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
    const pb = String(b || '0').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
    for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
      if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0);
    }
    return 0;
  }

  let isUpdateAvailable = false;

  function setUpdateHeaderIndicator(labelText, hasUpdate) {
    isUpdateAvailable = Boolean(hasUpdate);
    const deskLabel = document.getElementById('header-update-label');
    const deskBtn = document.getElementById('header-update-btn');
    const mobBtn = document.getElementById('header-update-btn-mobile');
    if (deskLabel) deskLabel.textContent = labelText;
    [deskBtn, mobBtn].forEach((btn) => {
      if (!btn) return;
      btn.classList.toggle('border-red-500', hasUpdate);
      btn.classList.toggle('bg-red-950/50', hasUpdate);
      btn.setAttribute('aria-label', hasUpdate ? 'Download app update in browser' : 'Check for app updates');
      btn.setAttribute('title', hasUpdate ? 'Download app update in browser' : 'Check for app updates');
    });
  }

  window.handleHeaderUpdateClick = function () {
    if (isUpdateAvailable && updateDownloadUrl) {
      showUpdateBannerMessage(`Downloading RetroStream update in external browser...`, true);
      return window.openUpdateDownload();
    }
    return window.checkForUpdates(true);
  };

  function showUpdateBannerMessage(message, showDownloadBtn) {
    const banner = document.getElementById('update-banner');
    const txt = document.getElementById('update-banner-text');
    const dlBtn = document.getElementById('update-download-btn');
    if (txt) txt.textContent = message;
    if (dlBtn) dlBtn.classList.toggle('hidden', !showDownloadBtn);
    if (banner) {
      banner.classList.remove('hidden');
      banner.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }

  function toDirectDownloadUrl(url) {
    return String(url || '').replace(
      /^https:\/\/github\.com\/([^/]+\/[^/]+)\/raw\/([^?#]+)/i,
      'https://raw.githubusercontent.com/$1/$2'
    );
  }

  window.checkForUpdates = async function (manual = false) {
    const statusEl = document.getElementById('update-status-text');
    if (manual) {
      if (statusEl) statusEl.textContent = 'Checking for updates...';
      setUpdateHeaderIndicator('Checking...', false);
    }
    try {
      let latestVer = '';
      let latestCode = 0;
      let dlUrl = '';
      try {
        const res = await fetch(`https://raw.githubusercontent.com/${GITHUB_REPO}/main/version.json?t=${Date.now()}`, { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          latestVer = data.version || '';
          latestCode = Number(data.versionCode) || 0;
          const dls = data.downloads || {};
          dlUrl = dls[APP_VARIANT] || dls.smartphone || data.releaseUrl || `https://github.com/${GITHUB_REPO}`;
        }
      } catch (e) {}

      if (!latestVer) {
        const relRes = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`);
        if (relRes.ok) {
          const rel = await relRes.json();
          latestVer = (rel.tag_name || '').replace(/^v/i, '');
          const assets = Array.isArray(rel.assets) ? rel.assets : [];
          const apkHint = APP_VARIANT === 'android-tv' ? 'android-tv' : 'smartphone';
          const matched = assets.find((a) => String(a.name || '').toLowerCase().includes(apkHint))
            || assets.find((a) => String(a.name || '').toLowerCase().endsWith('.apk'));
          dlUrl = (matched && matched.browser_download_url) || rel.html_url || `https://github.com/${GITHUB_REPO}/releases`;
        }
      }

      if (!latestVer) throw new Error('Unavailable');

      const hasNewerVersion = compareVersions(latestVer, APP_VERSION) > 0 || (latestCode > APP_VERSION_CODE && compareVersions(latestVer, APP_VERSION) >= 0);
      if (hasNewerVersion) {
        updateDownloadUrl = toDirectDownloadUrl(dlUrl);
        showUpdateBannerMessage(`RetroStream v${latestVer} is available (installed: v${APP_VERSION})`, true);
        if (statusEl) statusEl.textContent = `Update v${latestVer} Ready`;
        setUpdateHeaderIndicator(`Update v${latestVer}`, true);
        return { status: 'update-available', currentVersion: APP_VERSION, latestVersion: latestVer, versionCode: latestCode || APP_VERSION_CODE, downloadUrl: dlUrl };
      } else {
        updateDownloadUrl = '';
        if (statusEl) statusEl.textContent = `Up to date (v${APP_VERSION})`;
        setUpdateHeaderIndicator('Up to date', false);
        if (manual) {
          showUpdateBannerMessage(`You are on the latest version (RetroStream v${APP_VERSION}).`, false);
        }
        return { status: 'up-to-date', currentVersion: APP_VERSION, latestVersion: latestVer, versionCode: latestCode || APP_VERSION_CODE, downloadUrl: dlUrl };
      }
    } catch (e) {
      if (statusEl) statusEl.textContent = manual ? `Offline (v${APP_VERSION})` : `v${APP_VERSION} • Check Updates`;
      setUpdateHeaderIndicator('Updates', false);
      if (manual) {
        showUpdateBannerMessage(`Could not check for updates right now. Installed: v${APP_VERSION}.`, false);
      }
      return { status: 'error', currentVersion: APP_VERSION, latestVersion: '', versionCode: APP_VERSION_CODE, downloadUrl: '' };
    }
  };

  window.openUpdateDownload = function () {
    if (!isUpdateAvailable || !updateDownloadUrl) return false;
    const url = toDirectDownloadUrl(updateDownloadUrl);
    let opened = false;
    if (window.RetroNative && typeof window.RetroNative.openExternalUrl === 'function') {
      opened = window.RetroNative.openExternalUrl(url) === true;
    } else if (!window.RetroNative) {
      const win = window.open(url, '_blank', 'noopener,noreferrer');
      opened = Boolean(win);
    }
    if (!opened) {
      showUpdateBannerMessage(`No external browser app found. Download manually in browser: ${url}`, false);
    } else {
      const txt = document.getElementById('update-banner-text');
      if (txt) txt.textContent = 'Update download started in external browser.';
    }
    return opened;
  };

  window.dismissUpdateBanner = function () {
    const banner = document.getElementById('update-banner');
    if (banner) banner.classList.add('hidden');
  };

  window.reloadAppPage = async function () {
    ['header-reload-btn', 'header-reload-btn-mobile', 'details-reload-btn', 'footer-reload-btn', 'age-gate-reload-btn', 'loader-reload-btn'].forEach((id) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      const svg = btn.querySelector ? btn.querySelector('svg') : null;
      if (svg && svg.classList) {
        svg.classList.add('animate-spin');
        setTimeout(() => svg.classList.remove('animate-spin'), 700);
      }
    });
    if (currentController) {
      try { currentController.abort(); } catch (e) {}
    }
    memoryCache.clear();
    metadataCache.clear();
    if (window.RetroNative && typeof window.RetroNative.reloadPage === 'function') {
      window.RetroNative.reloadPage();
      return 'reloaded-webview';
    }
    if (detailsView && !detailsView.classList.contains('hidden') && activeIdentifier) {
      await openDetails(activeIdentifier, false);
      return 'reloaded-details';
    }
    globalItems = [];
    renderNavigation();
    renderCategoryFeed(currentCategory, currentSearch);
    await fetchArchiveData(currentCategory, currentSearch);
    window.checkForUpdates(false);
    return 'reloaded-home';
  };

  // --- PERSISTENCE (WebView localStorage + Native SharedPreferences Backup) ---
  function savePersistentItem(key, serializedValue) {
    try {
      localStorage.setItem(key, serializedValue);
    } catch (e) {}
    try {
      if (window.RetroNative && typeof window.RetroNative.saveState === 'function') {
        window.RetroNative.saveState(key, serializedValue);
      }
    } catch (e) {}
  }

  function loadPersistentItem(key, legacyKey = null) {
    let val = null;
    try {
      val = localStorage.getItem(key);
      if (!val && legacyKey) val = localStorage.getItem(legacyKey);
    } catch (e) {}
    if (!val) {
      try {
        if (window.RetroNative && typeof window.RetroNative.loadState === 'function') {
          const nativeVal = window.RetroNative.loadState(key) || (legacyKey ? window.RetroNative.loadState(legacyKey) : '');
          if (nativeVal) {
            val = nativeVal;
            try { localStorage.setItem(key, nativeVal); } catch (e) {}
          }
        }
      } catch (e) {}
    }
    return val;
  }

  function loadWatchlistAndContinueWatching() {
    try {
      const stored = loadPersistentItem('retrostream_watchlist');
      watchlist = stored ? JSON.parse(stored) : [];
    } catch (e) {
      watchlist = [];
    }
    try {
      const storedCW = loadPersistentItem('retrostream_continue_watching', 'retrostream_history');
      continueWatchingList = storedCW ? JSON.parse(storedCW) : [];
    } catch (e) {
      continueWatchingList = [];
    }
    try {
      const storedKids = loadPersistentItem('retrostream_kids_mode');
      if (storedKids === 'true' || storedKids === 'false') {
        isKidsMode = storedKids === 'true';
      }
    } catch (e) {}
  }

  function applyKidsModeUI() {
    ['kids-mode-status', 'kids-mode-status-mobile'].forEach((id) => {
      const span = document.getElementById(id);
      if (span) span.textContent = isKidsMode ? 'Safe: ON' : 'Safe: OFF';
    });
    ['kids-mode-btn', 'kids-mode-btn-mobile'].forEach((id) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      const hiddenMob = id === 'kids-mode-btn' ? 'hidden md:flex ' : 'flex md:hidden ';
      btn.className = isKidsMode
        ? `${hiddenMob}rs-tap items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border border-emerald-800/80 bg-emerald-950/40 text-emerald-300 hover:bg-emerald-900/50 transition-all shadow-sm whitespace-nowrap shrink-0`
        : `${hiddenMob}rs-tap items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border border-gray-800 bg-gray-900 text-gray-300 hover:border-gray-700 transition-all shadow-sm whitespace-nowrap shrink-0`;
    });
  }

  function saveToContinueWatching(item, episodeTitle = null) {
    if (!item || !item.identifier) return;
    const cwItem = {
      identifier: item.identifier,
      title: String(item.title || item.identifier),
      description: item.description,
      year: item.year,
      downloads: item.downloads,
      language: item.language,
      lastEpisode: episodeTitle ? String(episodeTitle) : 'Full Feature',
      watchedAt: Date.now(),
    };
    continueWatchingList = continueWatchingList.filter((h) => h.identifier !== item.identifier);
    continueWatchingList.unshift(cwItem);
    if (continueWatchingList.length > 30) continueWatchingList.pop();
    savePersistentItem('retrostream_continue_watching', JSON.stringify(continueWatchingList));

    if (currentCategory === 'Home' && !currentSearch && globalItems.length > 0) {
      renderOttRails(globalItems);
    }
  }

  window.removeFromContinueWatching = function (identifier, event) {
    if (event) event.stopPropagation();
    continueWatchingList = continueWatchingList.filter((h) => h.identifier !== identifier);
    savePersistentItem('retrostream_continue_watching', JSON.stringify(continueWatchingList));
    if (currentCategory === 'Home' && !currentSearch && globalItems.length > 0) {
      renderOttRails(globalItems);
    }
  };

  window.toggleWatchlist = function (identifier, event) {
    if (event) event.stopPropagation();
    const idx = watchlist.findIndex((w) => w.identifier === identifier);
    if (idx >= 0) {
      watchlist.splice(idx, 1);
    } else {
      const item =
        globalItems.find((i) => i.identifier === identifier) ||
        continueWatchingList.find((h) => h.identifier === identifier) ||
        CURATED_ARCHIVE_SEEDS.find((s) => s.identifier === identifier);
      if (item) watchlist.unshift(item);
    }
    savePersistentItem('retrostream_watchlist', JSON.stringify(watchlist));

    if (currentCategory === 'My List') {
      globalItems = [...watchlist];
      applyFiltersAndSort();
    } else if (currentCategory === 'Home' && !currentSearch && globalItems.length > 0) {
      renderBillboardHero(globalItems[0]);
      renderOttRails(globalItems);
    }
    if (activeIdentifier === identifier && detailsMetaContainer) {
      const activeItem =
        globalItems.find((i) => i.identifier === identifier) ||
        CURATED_ARCHIVE_SEEDS.find((s) => s.identifier === identifier) ||
        { identifier, title: detailsHeaderTitle ? detailsHeaderTitle.textContent : identifier };
      renderDetailsMeta(activeItem);
    }
    renderNavigation();
  };

  window.toggleKidsMode = function () {
    isKidsMode = !isKidsMode;
    savePersistentItem('retrostream_kids_mode', String(isKidsMode));
    applyKidsModeUI();
    fetchArchiveData(currentCategory, currentSearch);
  };

  function renderNavigation() {
    if (!desktopCatContainer) desktopCatContainer = document.getElementById('desktop-categories');
    if (!mobileCatContainer) mobileCatContainer = document.getElementById('mobile-categories');

    if (desktopCatContainer) {
      desktopCatContainer.innerHTML = categories
        .map(
          (c) => `
          <button
            type="button"
            onclick="setCategory('${escapeAttribute(c.name)}')"
            aria-label="${cleanText(c.name)}"
            class="rs-tap transition-colors hover:text-white whitespace-nowrap flex items-center gap-1.5 px-2.5 py-2 rounded-lg ${currentCategory === c.name ? 'text-red-500 font-bold border-b-2 border-red-600' : 'text-gray-400'}"
          >
            <i data-feather="${c.icon}" class="w-3.5 h-3.5"></i>
            <span>${cleanText(c.name)}</span>
            ${c.name === 'My List' && watchlist.length > 0 ? `<span class="bg-red-600 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold ml-0.5">${watchlist.length}</span>` : ''}
          </button>`
        )
        .join('');
    }

    if (mobileCatContainer) {
      mobileCatContainer.innerHTML = categories
        .map(
          (c) => `
          <button
            type="button"
            onclick="setCategory('${escapeAttribute(c.name)}')"
            aria-label="${cleanText(c.name)}"
            class="rs-tap whitespace-nowrap text-xs font-bold px-3.5 py-2 rounded-full border flex items-center gap-1.5 transition-all shrink-0 ${currentCategory === c.name ? 'bg-red-600 border-red-600 text-white' : 'bg-gray-900 border-gray-800 text-gray-300 hover:text-white'}"
          >
            <i data-feather="${c.icon}" class="w-3.5 h-3.5"></i>
            <span>${cleanText(c.name)}</span>
            ${c.name === 'My List' && watchlist.length > 0 ? `<span class="bg-white text-red-600 text-[10px] px-1.5 py-0.5 rounded-full font-bold">${watchlist.length}</span>` : ''}
          </button>`
        )
        .join('');
    }
    window.feather.replace();
  }

  window.setCategory = function (catName) {
    currentCategory = catName;
    currentSearch = '';
    if (mainSearchInput) mainSearchInput.value = '';
    if (detailsSearchInput) detailsSearchInput.value = '';
    if (mainClearBtn) mainClearBtn.classList.add('hidden');
    renderNavigation();
    fetchArchiveData(currentCategory, '');
  };

  function closeDetailsView(shouldPopHistory = true) {
    exitFullscreenIfActive();
    if (detailsPlayerContainer) detailsPlayerContainer.innerHTML = '';
    if (detailsView) detailsView.classList.add('hidden');
    if (homeView) homeView.classList.remove('hidden');
    if (mainFooter) mainFooter.classList.remove('hidden');
    document.body.style.overflow = '';
    activeEpisodesList = [];
    currentEpisodeIndex = 0;
    activeIdentifier = null;

    if (shouldPopHistory && window.location.hash.startsWith('#watch')) {
      if (window.history.state && window.history.state.view === 'details') {
        window.history.back();
      } else {
        history.replaceState({ view: 'home' }, '', window.location.pathname + window.location.search);
      }
    }
  }
  window.closeDetailsView = closeDetailsView;

  function renderSkeletons(catName, search) {
    if (catName === 'Home' && !search) {
      if (ottRailsFeed && ottRailsFeed.children.length === 0) {
        ottRailsFeed.innerHTML = `
          <div class="space-y-8 animate-pulse">
            <div class="h-6 w-48 bg-gray-900 rounded-lg"></div>
            <div class="flex gap-4 overflow-hidden">
              ${Array(6).fill(0).map(() => '<div class="w-44 h-64 bg-gray-900 rounded-2xl shrink-0"></div>').join('')}
            </div>
          </div>`;
      }
    } else if (mediaGrid) {
      mediaGrid.innerHTML = Array(12).fill(0).map(() => '<div class="aspect-[2/3] w-full rounded-2xl bg-gray-900 animate-pulse"></div>').join('');
    }
  }

  // --- AUTO-SUGGESTIONS SEARCH ENGINE ---
  function setupSearchListeners() {
    mainSearchInput = document.getElementById('search-input');
    detailsSearchInput = document.getElementById('details-search-input');
    mainSuggestions = document.getElementById('search-suggestions');
    detailsSuggestions = document.getElementById('details-search-suggestions');
    mainClearBtn = document.getElementById('clear-search-btn');
    detailsClearBtn = document.getElementById('details-clear-search-btn');

    if (mainSearchInput) {
      mainSearchInput.addEventListener('input', (e) => {
        const val = e.target.value.trim();
        if (mainClearBtn) mainClearBtn.classList.toggle('hidden', !val);
        triggerAutoSuggestions(val, mainSuggestions);
      });
      mainSearchInput.addEventListener('focus', () => {
        if (mainSearchInput.value.trim().length >= 2 && mainSuggestions) mainSuggestions.classList.remove('hidden');
      });
    }

    if (detailsSearchInput) {
      detailsSearchInput.addEventListener('input', (e) => {
        const val = e.target.value.trim();
        if (detailsClearBtn) detailsClearBtn.classList.toggle('hidden', !val);
        triggerAutoSuggestions(val, detailsSuggestions);
      });
      detailsSearchInput.addEventListener('focus', () => {
        if (detailsSearchInput.value.trim().length >= 2 && detailsSuggestions) detailsSuggestions.classList.remove('hidden');
      });
    }

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#search-form') && mainSuggestions) mainSuggestions.classList.add('hidden');
      if (!e.target.closest('#details-search-form') && detailsSuggestions) detailsSuggestions.classList.add('hidden');
    });
  }

  function triggerAutoSuggestions(query, dropdownEl) {
    clearTimeout(debounceTimer);
    if (!dropdownEl) return;

    if (!query || query.length < 2) {
      dropdownEl.classList.add('hidden');
      dropdownEl.innerHTML = '';
      return;
    }

    dropdownEl.innerHTML = `
      <div class="p-3 text-xs text-gray-400 flex items-center justify-center gap-2">
        <i data-feather="loader" class="w-3.5 h-3.5 animate-spin text-red-500"></i> Indexing Archives...
      </div>`;
    dropdownEl.classList.remove('hidden');
    window.feather.replace();

    debounceTimer = setTimeout(async () => {
      try {
        const cleanQ = query.replace(/[^\w\s]/gi, '').trim();
        const tokens = cleanQ.split(/\s+/).filter(Boolean);
        const prefixQuery = tokens.map((t) => `title:(${t}*)`).join(' AND ');
        const url = `https://archive.org/advancedsearch.php?q=mediatype:movies AND (${prefixQuery} OR title:("${cleanQ}") OR subject:("${cleanQ}"))&fl[]=identifier&fl[]=title&fl[]=year&fl[]=downloads&fl[]=subject&sort[]=downloads+desc&rows=10&output=json`;

        let docs = [];
        try {
          const res = await fetch(url);
          const data = await res.json();
          docs = data.response?.docs || [];
        } catch (netErr) {}

        const seedMatches = CURATED_ARCHIVE_SEEDS.filter((s) => calculateSearchRelevance(s, cleanQ) > 15);
        const combinedDocs = [...seedMatches];
        docs.forEach((d) => {
          if (!combinedDocs.some((x) => x.identifier === d.identifier)) combinedDocs.push(d);
        });
        combinedDocs.sort((a, b) => calculateSearchRelevance(b, cleanQ) - calculateSearchRelevance(a, cleanQ));

        if (combinedDocs.length === 0) {
          dropdownEl.innerHTML = `<div class="p-3 text-xs text-gray-400 text-center font-medium">No matching titles found for "${cleanText(query)}"</div>`;
          return;
        }

        dropdownEl.innerHTML = combinedDocs
          .slice(0, 8)
          .map((doc) => {
            const cleanT = cleanText(doc.title);
            const matchInfo = getSearchMatchReason(doc, cleanQ);
            const badgeClass =
              matchInfo?.type === 'exact'
                ? 'bg-red-600 text-white'
                : matchInfo?.type === 'title'
                ? 'bg-red-950/80 text-red-300 border border-red-800/60'
                : 'bg-gray-800 text-gray-300';

            return `
            <button
              type="button"
              onclick="selectSuggestion('${escapeAttribute(doc.identifier)}')"
              aria-label="${cleanT}"
              class="rs-tap w-full text-left p-3 hover:bg-gray-800/90 cursor-pointer border-b border-gray-800/60 last:border-0 transition-colors flex items-center justify-between gap-2"
            >
              <div class="flex items-center gap-2 min-w-0">
                <i data-feather="play-circle" class="w-4 h-4 text-red-500 shrink-0"></i>
                <div class="flex flex-col min-w-0">
                  <span class="text-xs font-semibold text-gray-200 truncate">${cleanT}</span>
                  <div class="flex items-center gap-1.5 mt-0.5">
                    <span class="text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded ${badgeClass}">${matchInfo ? matchInfo.label : 'Match'}</span>
                    <span class="text-[10px] text-gray-400 font-bold">${doc.year || 'Classic'}</span>
                  </div>
                </div>
              </div>
              <i data-feather="chevron-right" class="w-4 h-4 text-gray-500 shrink-0"></i>
            </button>`;
          })
          .join('');
        window.feather.replace();
      } catch (e) {
        dropdownEl.innerHTML = '<div class="p-3 text-xs text-red-400 text-center">Unable to load suggestions</div>';
      }
    }, 220);
  }

  window.selectSuggestion = function (identifier) {
    if (mainSuggestions) mainSuggestions.classList.add('hidden');
    if (detailsSuggestions) detailsSuggestions.classList.add('hidden');
    openDetails(identifier);
  };

  window.quickSearch = function (query) {
    if (mainSearchInput) mainSearchInput.value = query;
    currentSearch = query;
    searchFilterMode = 'all';
    if (mainClearBtn) mainClearBtn.classList.remove('hidden');
    fetchArchiveData(currentCategory, query);
  };

  window.handleSearchSubmit = function (event, source) {
    event.preventDefault();
    const input = source === 'details' ? detailsSearchInput : mainSearchInput;
    if (!input) return;

    const q = input.value.trim();
    currentSearch = q;
    searchFilterMode = 'all';

    if (source === 'details') closeDetailsView();
    if (mainSearchInput) mainSearchInput.value = q;
    if (mainClearBtn) mainClearBtn.classList.toggle('hidden', !q);
    if (mainSuggestions) mainSuggestions.classList.add('hidden');
    if (detailsSuggestions) detailsSuggestions.classList.add('hidden');

    fetchArchiveData(currentCategory, currentSearch);
  };

  window.clearSearch = function (source) {
    if (source === 'main' || source === 'both') {
      if (mainSearchInput) mainSearchInput.value = '';
      if (mainClearBtn) mainClearBtn.classList.add('hidden');
      if (mainSuggestions) mainSuggestions.classList.add('hidden');
    }
    if (source === 'details' || source === 'both') {
      if (detailsSearchInput) detailsSearchInput.value = '';
      if (detailsClearBtn) detailsClearBtn.classList.add('hidden');
      if (detailsSuggestions) detailsSuggestions.classList.add('hidden');
    }
    if (currentSearch) {
      currentSearch = '';
      fetchArchiveData(currentCategory, '');
    }
  };

  function seedMatchesCategory(seed, catName) {
    if (!catName || catName === 'Home') return true;
    const t = toSafeStr(seed.title), s = toSafeStr(seed.subject), g = toSafeStr(seed.genre), l = toSafeStr(seed.language), c = toSafeStr(seed.collection);
    if (catName === 'Devotional & Epics') return Boolean(seed.isDevotional || g === 'devotional' || s.includes('devotional') || s.includes('mythology'));
    if (catName === 'TV Serials') return g === 'serial' || c.includes('classic_tv');
    if (catName === 'Hindi Classics') return l.includes('hindi') || s.includes('hindi');
    if (catName === 'World Cinema') return g === 'world' || l.includes('german') || l.includes('french') || l.includes('russian');
    if (catName === 'Movies') return c.includes('feature_films') || g !== 'serial';
    if (catName === 'Animation') return g === 'animation' || c.includes('animation');
    if (catName === 'Mystery & Noir') return g === 'mystery' || s.includes('mystery') || s.includes('noir');
    if (catName === 'Westerns') return g === 'western' || s.includes('western');
    if (catName === 'Sci-Fi & Cult') return g === 'scifi' || g === 'horror' || c.includes('scifi');
    if (catName === 'Silent Era') return c.includes('silent') || (parseInt(seed.year, 10) && parseInt(seed.year, 10) < 1930);
    return true;
  }

  // --- ARCHIVE DATA RETRIEVAL ---
  async function fetchArchiveData(catName, search) {
    if (currentController) currentController.abort();

    if (catName === 'My List' && !search) {
      globalItems = [...watchlist];
      renderCategoryFeed(catName, search);
      return;
    }

    const cacheKey = `${catName}__${search}__${isKidsMode}`;
    if (memoryCache.has(cacheKey)) {
      globalItems = memoryCache.get(cacheKey);
      renderCategoryFeed(catName, search);
      return;
    }

    const instantSeeds = search
      ? CURATED_ARCHIVE_SEEDS.filter((seed) => calculateSearchRelevance(seed, search) > 15)
      : CURATED_ARCHIVE_SEEDS.filter((seed) => seedMatchesCategory(seed, catName));

    if (instantSeeds.length > 0 && catName !== 'Home' && !search) {
      globalItems = instantSeeds;
      renderCategoryFeed(catName, search);
    } else if (globalItems.length === 0 || search || catName !== 'Home') {
      renderSkeletons(catName, search);
    }

    try {
      currentController = new AbortController();
      let query = 'mediatype:movies';

      if (search) {
        const cleanQ = search.replace(/[^\w\s]/gi, '').trim();
        const tokens = cleanQ.split(/\s+/).filter(Boolean);
        const prefixClauses = tokens.map((t) => `title:(${t}*)`).join(' AND ');
        query += ` AND (${prefixClauses} OR title:("${cleanQ}") OR subject:("${cleanQ}") OR subject:(${tokens.join(' ')}) OR description:("${cleanQ}"))`;
      } else {
        const catConfig = categories.find((c) => c.name === catName);
        if (catConfig && catConfig.collection && !catConfig.collection.startsWith('_')) {
          query += ` AND collection:${catConfig.collection}`;
        } else {
          query += ' AND (collection:feature_films OR collection:classic_tv OR collection:animationandcartoons OR collection:SciFi_Horror OR collection:silent_films)';
        }

        if (catName === 'Devotional & Epics') {
          query += ' AND (subject:(devotional OR mahabharat OR ramayan OR mythology OR epic OR puran OR god OR krishna OR vishnu) OR title:(mahabharat OR ramayan OR harishchandra OR krishna OR rama))';
        } else if (catName === 'Hindi Classics') {
          query += ' AND (language:(hindi OR urdu OR san) OR subject:(hindi OR bollywood OR india) OR title:(hindi OR mahabharat OR ramayan))';
        } else if (catName === 'World Cinema') {
          query += ' AND (collection:silent_films OR language:(german OR french OR russian OR italian OR japanese OR spanish) OR subject:(expressionism OR montage OR french OR german OR foreign))';
        } else if (catName === 'Mystery & Noir') {
          query += ' AND (subject:(mystery OR detective OR noir OR crime OR thriller) OR title:(mystery OR holmes OR detective))';
        } else if (catName === 'Westerns') {
          query += ' AND (subject:(western OR gunslinger OR frontier OR cowboy) OR title:(trail OR western OR outlaw))';
        }
      }

      const fields = ['identifier', 'title', 'description', 'year', 'downloads', 'subject', 'collection', 'language']
        .map((f) => `fl[]=${encodeURIComponent(f)}`)
        .join('&');
      const url = `https://archive.org/advancedsearch.php?q=${encodeURIComponent(query)}&${fields}&sort[]=downloads+desc&rows=80&page=1&output=json`;

      const response = await fetch(url, { signal: currentController.signal });
      const data = await response.json();
      let fetchedDocs = data.response?.docs || [];

      if (isKidsMode) {
        const matureWords = ['adult', 'horror', 'slasher', 'gore', 'murder', 'exploitation'];
        fetchedDocs = fetchedDocs.filter((doc) => {
          const t = toSafeStr(doc.title);
          return !matureWords.some((w) => t.includes(w));
        });
      }

      const matchedSeeds = search
        ? CURATED_ARCHIVE_SEEDS.filter((seed) => calculateSearchRelevance(seed, search) > 15)
        : CURATED_ARCHIVE_SEEDS.filter((seed) => seedMatchesCategory(seed, catName));
      const seedIds = new Set(matchedSeeds.map((s) => s.identifier));
      const mergedDocs = [...matchedSeeds, ...fetchedDocs.filter((d) => !seedIds.has(d.identifier))];

      globalItems = mergedDocs.length > 0 ? mergedDocs : search ? [] : [...CURATED_ARCHIVE_SEEDS];
      memoryCache.set(cacheKey, globalItems);
      renderCategoryFeed(catName, search);
    } catch (error) {
      if (error.name === 'AbortError') return;
      globalItems = search
        ? CURATED_ARCHIVE_SEEDS.filter((seed) => calculateSearchRelevance(seed, search) > 15)
        : CURATED_ARCHIVE_SEEDS.filter((seed) => seedMatchesCategory(seed, catName));
      renderCategoryFeed(catName, search);
    }
  }

  window.setSearchFilterMode = function (mode) {
    searchFilterMode = mode;
    applyFiltersAndSort();
  };

  function renderCategoryFeed(catName, search) {
    const quickPills = document.getElementById('search-quick-pills');
    if (catName === 'Home' && !search) {
      billboardHero.classList.remove('hidden');
      filterBar.classList.add('hidden');
      gridViewSection.classList.add('hidden');
      ottRailsFeed.classList.remove('hidden');
      if (quickPills) quickPills.classList.add('hidden');
      if (globalItems.length > 0) {
        renderBillboardHero(globalItems[0]);
        renderOttRails(globalItems);
      }
    } else {
      billboardHero.classList.add('hidden');
      ottRailsFeed.classList.add('hidden');
      filterBar.classList.remove('hidden');
      gridViewSection.classList.remove('hidden');

      if (search) {
        if (quickPills) quickPills.classList.remove('hidden');
        gridTitle.innerHTML = `
          <div class="flex flex-col gap-3 w-full">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <span class="flex items-center gap-2">
                <span class="w-1.5 h-6 bg-red-600 rounded-full shadow-lg shadow-red-600/50"></span>
                <span>Results for: <span class="text-white">"${cleanText(search)}"</span></span>
              </span>
              <div class="flex items-center gap-1.5 bg-gray-950 p-1 rounded-xl border border-gray-800 text-[11px] font-bold">
                <button type="button" onclick="setSearchFilterMode('all')" class="rs-tap px-3 py-2 rounded-lg ${searchFilterMode === 'all' ? 'bg-red-600 text-white shadow-md' : 'text-gray-300 hover:text-white'} transition-all">All Matches</button>
                <button type="button" onclick="setSearchFilterMode('title')" class="rs-tap px-3 py-2 rounded-lg ${searchFilterMode === 'title' ? 'bg-red-600 text-white shadow-md' : 'text-gray-300 hover:text-white'} transition-all">Titles Only</button>
                <button type="button" onclick="setSearchFilterMode('topic')" class="rs-tap px-3 py-2 rounded-lg ${searchFilterMode === 'topic' ? 'bg-red-600 text-white shadow-md' : 'text-gray-300 hover:text-white'} transition-all">Topics &amp; Cast</button>
              </div>
            </div>
          </div>`;
      } else {
        if (quickPills) quickPills.classList.add('hidden');
        gridTitle.innerHTML =
          catName === 'My List'
            ? `<span class="w-1.5 h-6 bg-red-600 rounded-full shadow-lg shadow-red-600/50"></span> Favourites &amp; My List (${watchlist.length})`
            : `<span class="w-1.5 h-6 bg-red-600 rounded-full shadow-lg shadow-red-600/50"></span> ${cleanText(catName)} Collection`;
      }
      applyFiltersAndSort();
    }
  }

  // --- BILLBOARD HERO SPOTLIGHT ---
  function renderBillboardHero(featured) {
    const desc = featured.description ? cleanText(featured.description) : 'Experience this restored cinema classic streamed directly from public domain archives.';
    const isFav = watchlist.some((w) => w.identifier === featured.identifier);

    billboardHero.innerHTML = `
      <div class="relative rs-hero-stage w-full overflow-hidden">
        <div class="absolute inset-0">
          <img
            src="https://archive.org/services/img/${encodeURIComponent(featured.identifier)}"
            alt="${cleanText(featured.title)}"
            onerror="handleImageError(this)"
            class="w-full h-full object-cover object-center opacity-40 scale-105 filter contrast-125"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-transparent"></div>
          <div class="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/80 to-transparent"></div>
        </div>

        <div class="absolute bottom-0 left-0 w-full p-5 sm:p-10 lg:p-16 lg:w-3/4 z-10 flex flex-col justify-end h-full">
          <div class="flex flex-wrap items-center gap-2 mb-2.5">
            <span class="bg-red-600 text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md shadow-lg">★ FEATURED SPOTLIGHT</span>
            <span class="text-xs font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-600/40 px-2 py-0.5 rounded">99% Match</span>
            <span class="text-xs text-gray-300 font-bold bg-gray-900/80 px-2 py-0.5 rounded border border-gray-800">${cleanText(featured.language || 'Multi-Audio')}</span>
            <span class="text-xs text-gray-300 font-bold bg-gray-900/80 px-2 py-0.5 rounded border border-gray-800">${cleanText(featured.year || 'Classic')}</span>
          </div>

          <h1 class="text-2xl sm:text-4xl lg:text-6xl font-black mb-2.5 leading-tight tracking-tight text-white font-cinzel drop-shadow-2xl">${cleanText(featured.title)}</h1>
          <p class="text-gray-300 text-xs sm:text-sm lg:text-base mb-5 line-clamp-3 max-w-2xl leading-relaxed drop-shadow">${desc}</p>

          <div class="flex flex-wrap items-center gap-3">
            <button id="hero-play-btn" type="button" onclick="openDetails('${escapeAttribute(featured.identifier)}')" aria-label="Play ${cleanText(featured.title)}" class="rs-tap inline-flex items-center gap-2.5 bg-red-600 hover:bg-red-700 text-white px-7 py-3 rounded-full font-bold transition-all shadow-xl hover:scale-105 text-xs sm:text-sm uppercase tracking-wider">
              <i data-feather="play" class="w-4 h-4"></i> Play Now
            </button>
            <button type="button" onclick="toggleWatchlist('${escapeAttribute(featured.identifier)}', event)" aria-label="${isFav ? 'Remove from Favourites' : 'Add to Favourites'}" class="rs-tap inline-flex items-center gap-2 bg-gray-900/90 hover:bg-gray-800 border border-gray-700 text-gray-100 hover:text-white px-5 py-3 rounded-full font-bold transition-all shadow-lg text-xs sm:text-sm uppercase tracking-wider">
              <i data-feather="${isFav ? 'check' : 'heart'}" class="w-4 h-4 ${isFav ? 'text-emerald-400' : ''}"></i>
              <span>${isFav ? 'In Favourites' : 'Add to Favourites'}</span>
            </button>
          </div>
        </div>
      </div>`;
    window.feather.replace();
  }

  // --- HORIZONTAL OTT RAILS ---
  function renderOttRails(items) {
    let railsHtml = '';
    if (continueWatchingList.length > 0) {
      railsHtml += buildCarouselRail('continue-watching-rail', 'Continue Watching', 'play-circle', continueWatchingList, false, true);
    }
    if (watchlist.length > 0) {
      railsHtml += buildCarouselRail('my-list-rail', 'Favourites &amp; My List', 'heart', watchlist, false);
    }
    railsHtml += buildCarouselRail('top-10-rail', 'Top 10 Retro Classics Today', 'trending-up', items.slice(0, 10), true);

    const devotional = items
      .filter((i) => {
        const t = toSafeStr(i.title), s = toSafeStr(i.subject), g = toSafeStr(i.genre);
        return i.isDevotional || g === 'devotional' || t.includes('mahabharat') || t.includes('ramayan') || t.includes('harishchandra') || s.includes('devotional') || s.includes('mythology') || s.includes('epic');
      })
      .slice(0, 14);
    if (devotional.length) railsHtml += buildCarouselRail('devotional-rail', 'Devotional, Spiritual &amp; Mythological Epics', 'sun', devotional);

    const tvSerials = items
      .filter((i) => {
        const t = toSafeStr(i.title), c = toSafeStr(i.collection), id = toSafeStr(i.identifier), g = toSafeStr(i.genre);
        return g === 'serial' || c.includes('classic_tv') || t.includes('episode') || t.includes('part') || t.includes('mahabharat') || t.includes('flash gordon') || t.includes('serial') || id.includes('mahabharat');
      })
      .slice(0, 14);
    if (tvSerials.length) railsHtml += buildCarouselRail('tv-serials-rail', 'Binge-Worthy TV Serials &amp; Epics', 'tv', tvSerials);

    const hindiCinema = items
      .filter((i) => {
        const l = toSafeStr(i.language), t = toSafeStr(i.title), s = toSafeStr(i.subject);
        return l.includes('hindi') || s.includes('hindi') || s.includes('indian cinema') || t.includes('mahabharat') || t.includes('ramayan') || t.includes('harishchandra');
      })
      .slice(0, 14);
    if (hindiCinema.length) railsHtml += buildCarouselRail('hindi-cinema-rail', 'Golden Age of Hindi Cinema (हिंदी क्लासिक्स)', 'compass', hindiCinema);

    const worldCinema = items
      .filter((i) => {
        const l = toSafeStr(i.language), g = toSafeStr(i.genre), t = toSafeStr(i.title), s = toSafeStr(i.subject);
        return g === 'world' || l.includes('german') || l.includes('french') || l.includes('russian') || s.includes('german expressionism') || s.includes('soviet') || t.includes('potemkin') || t.includes('caligari') || t.includes('metropolis') || t.includes('m - fritz');
      })
      .slice(0, 14);
    if (worldCinema.length) railsHtml += buildCarouselRail('world-cinema-rail', 'World Cinema &amp; International Masterpieces', 'globe', worldCinema);

    const mystery = items
      .filter((i) => {
        const t = toSafeStr(i.title), s = toSafeStr(i.subject), g = toSafeStr(i.genre);
        return g === 'mystery' || t.includes('sherlock') || t.includes('charade') || t.includes('d.o.a') || s.includes('mystery') || s.includes('detective') || s.includes('noir') || s.includes('thriller');
      })
      .slice(0, 14);
    if (mystery.length) railsHtml += buildCarouselRail('mystery-rail', 'Mystery, Crime &amp; Film Noir Vault', 'eye', mystery);

    const westerns = items
      .filter((i) => {
        const t = toSafeStr(i.title), s = toSafeStr(i.subject), g = toSafeStr(i.genre);
        return g === 'western' || t.includes('badman') || t.includes('santa fe') || s.includes('western') || s.includes('gunslinger') || s.includes('frontier');
      })
      .slice(0, 14);
    if (westerns.length) railsHtml += buildCarouselRail('westerns-rail', 'Vintage Westerns &amp; Frontier Tales', 'map', westerns);

    const comedy = items
      .filter((i) => {
        const t = toSafeStr(i.title), s = toSafeStr(i.subject), g = toSafeStr(i.genre);
        return g === 'comedy' || t.includes('chaplin') || t.includes('keaton') || t.includes('friday') || s.includes('comedy') || s.includes('screwball');
      })
      .slice(0, 14);
    if (comedy.length) railsHtml += buildCarouselRail('comedy-rail', 'Comedy Legends &amp; Slapstick Masters', 'smile', comedy);

    const horror = items
      .filter((i) => {
        const t = toSafeStr(i.title), s = toSafeStr(i.subject), g = toSafeStr(i.genre);
        return g === 'horror' || t.includes('living dead') || t.includes('nosferatu') || t.includes('haunted') || t.includes('phantom') || t.includes('carnival') || s.includes('horror') || s.includes('vampire');
      })
      .slice(0, 14);
    if (horror.length) railsHtml += buildCarouselRail('horror-rail', 'Gothic Horror &amp; Cult Creature Features', 'shield', horror);

    const goldenAge = items.filter((i) => { const yr = parseInt(i.year, 10); return yr >= 1930 && yr <= 1950; }).slice(0, 14);
    if (goldenAge.length) railsHtml += buildCarouselRail('golden-age-rail', 'Hollywood Golden Age Classics (1930 - 1950)', 'film', goldenAge);

    const scifi = items
      .filter((i) => {
        const t = toSafeStr(i.title), s = toSafeStr(i.subject), c = toSafeStr(i.collection), g = toSafeStr(i.genre);
        return g === 'scifi' || t.includes('space') || t.includes('plan 9') || t.includes('little shop') || s.includes('sci-fi') || c.includes('scifi');
      })
      .slice(0, 14);
    if (scifi.length) railsHtml += buildCarouselRail('scifi-rail', 'Sci-Fi, Space &amp; Retro-Futurism', 'zap', scifi);

    const animation = items
      .filter((i) => {
        const c = toSafeStr(i.collection), t = toSafeStr(i.title), g = toSafeStr(i.genre);
        return g === 'animation' || c.includes('animation') || t.includes('cartoon') || t.includes('popeye') || t.includes('superman') || t.includes('betty boop') || t.includes('gulliver');
      })
      .slice(0, 14);
    if (animation.length) railsHtml += buildCarouselRail('animation-rail', 'Nostalgic Toons &amp; Fleischer Gems', 'heart', animation);

    const silent = items
      .filter((i) => {
        const yr = parseInt(i.year, 10), c = toSafeStr(i.collection), g = toSafeStr(i.genre);
        return g === 'silent' || (yr && yr < 1930) || c.includes('silent');
      })
      .slice(0, 14);
    if (silent.length) railsHtml += buildCarouselRail('silent-rail', 'Silent Era Treasures &amp; Pioneers (Pre-1930)', 'video', silent);

    ottRailsFeed.innerHTML = railsHtml;
    window.feather.replace();
  }

  function buildCarouselRail(railId, title, icon, railItems, isTop10 = false, isContinueWatching = false) {
    if (!railItems || railItems.length === 0) return '';

    const cardsHtml = railItems
      .map((item, idx) => {
        const cleanT = cleanText(item.title);
        const isFav = watchlist.some((w) => w.identifier === item.identifier);
        const imgUrl = `https://archive.org/services/img/${encodeURIComponent(item.identifier)}`;

        if (isTop10) {
          return `
            <button
              type="button"
              onclick="openDetails('${escapeAttribute(item.identifier)}')"
              aria-label="Top ${idx + 1}: ${cleanT}"
              class="rs-card-top10 group relative flex items-center shrink-0 cursor-pointer select-none transition-transform duration-300 hover:scale-105 mr-4 bg-transparent border-0 pl-2 pr-0 py-0 text-left"
            >
              <span class="top10-rank-num text-[76px] sm:text-[110px] font-black -mr-2 sm:-mr-3 z-20 select-none shrink-0">${idx + 1}</span>
              <div class="relative aspect-[2/3] w-36 sm:w-44 rounded-2xl overflow-hidden bg-gray-900 border border-gray-800 shadow-xl group-hover:border-red-600 transition-colors">
                <img src="${imgUrl}" onerror="handleImageError(this)" loading="lazy" alt="${cleanT}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div class="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent"></div>
                <div class="absolute bottom-2 left-2 right-2">
                  <span class="text-[9px] font-bold text-red-400 bg-red-950/80 px-1.5 py-0.5 rounded border border-red-900/60 uppercase">TOP 10</span>
                  <h4 class="text-xs font-bold text-white truncate mt-1">${cleanT}</h4>
                </div>
              </div>
            </button>`;
        }

        return `
          <div class="${isContinueWatching ? 'rs-card-cw' : 'rs-card-poster'} group relative flex flex-col shrink-0 select-none transition-all duration-300 hover:-translate-y-1.5 mr-3 sm:mr-4">
            <div class="relative ${isContinueWatching ? 'aspect-[16/10]' : 'aspect-[2/3]'} w-full rounded-2xl overflow-hidden bg-gray-900 border border-gray-800 shadow-xl group-hover:border-red-600 transition-all">
              <button
                type="button"
                onclick="openDetails('${escapeAttribute(item.identifier)}')"
                aria-label="Watch ${cleanT}"
                class="w-full h-full block bg-transparent border-0 p-0 text-left cursor-pointer"
              >
                <img src="${imgUrl}" onerror="handleImageError(this)" loading="lazy" alt="${cleanT}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div class="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent"></div>
                ${isContinueWatching ? `
                  <div class="absolute top-2 right-2">
                    <span class="text-[9px] font-black bg-red-600 text-white px-2 py-0.5 rounded shadow flex items-center gap-1 uppercase tracking-wider">
                      <i data-feather="rotate-ccw" class="w-2.5 h-2.5"></i> RESUME
                    </span>
                  </div>` : ''}
                <div class="absolute bottom-2 left-2.5 right-2.5">
                  <h4 class="text-xs font-bold text-gray-100 truncate group-hover:text-white" title="${cleanT}">${cleanT}</h4>
                  <div class="flex items-center justify-between text-[10px] text-gray-300 mt-0.5">
                    <span class="truncate max-w-[110px]">${isContinueWatching && item.lastEpisode ? cleanText(item.lastEpisode) : cleanText(item.language || item.year || 'Classic')}</span>
                    <span class="text-emerald-400 font-bold shrink-0">HD</span>
                  </div>
                  ${isContinueWatching ? '<div class="w-full bg-gray-800/90 h-1 rounded-full overflow-hidden mt-1.5"><div class="bg-red-600 h-full w-2/3"></div></div>' : ''}
                </div>
              </button>

              ${
                isContinueWatching
                  ? `<button type="button" onclick="removeFromContinueWatching('${escapeAttribute(item.identifier)}', event)" aria-label="Remove ${cleanT} from Continue Watching" title="Remove from Continue Watching" class="rs-tap-sq absolute top-1 left-1 rounded-full bg-gray-950/85 border border-gray-800 text-gray-300 hover:text-white hover:bg-red-900/90 transition-all z-20 flex items-center justify-center"><i data-feather="x" class="w-4 h-4"></i></button>`
                  : `<button type="button" onclick="toggleWatchlist('${escapeAttribute(item.identifier)}', event)" aria-label="${isFav ? 'Remove' : 'Add'} ${cleanT} ${isFav ? 'from' : 'to'} Favourites" title="Toggle Favourites" class="rs-tap-sq absolute top-1 right-1 rounded-full bg-gray-950/85 border border-gray-800 text-gray-200 hover:text-white transition-colors z-20 flex items-center justify-center"><i data-feather="heart" class="w-4 h-4 ${isFav ? 'text-red-500' : ''}"></i></button>`
              }
            </div>
          </div>`;
      })
      .join('');

    return `
      <section class="relative group/rail" aria-label="${cleanText(title)}">
        <div class="flex items-center justify-between mb-3 gap-2">
          <h3 class="text-base sm:text-xl font-black text-gray-100 flex items-center gap-2 font-cinzel min-w-0">
            <i data-feather="${icon}" class="w-4 h-4 text-red-500 shrink-0"></i>
            <span class="truncate">${title}</span>
          </h3>
          <div class="flex items-center gap-2 shrink-0">
            <button type="button" onclick="scrollRail('${railId}', -1)" aria-label="Scroll ${cleanText(title)} left" class="rs-tap-sq rounded-full bg-gray-900 border border-gray-800 text-gray-300 hover:text-white hover:border-red-600 transition-colors shadow flex items-center justify-center">
              <i data-feather="chevron-left" class="w-4 h-4"></i>
            </button>
            <button type="button" onclick="scrollRail('${railId}', 1)" aria-label="Scroll ${cleanText(title)} right" class="rs-tap-sq rounded-full bg-gray-900 border border-gray-800 text-gray-300 hover:text-white hover:border-red-600 transition-colors shadow flex items-center justify-center">
              <i data-feather="chevron-right" class="w-4 h-4"></i>
            </button>
          </div>
        </div>
        <div id="${railId}" class="flex items-center overflow-x-auto scrollbar-hide scroll-smooth py-2 px-1">${cardsHtml}</div>
      </section>`;
  }

  window.scrollRail = function (railId, direction) {
    const container = document.getElementById(railId);
    if (container) {
      container.scrollBy({ left: container.clientWidth * 0.75 * direction, behavior: 'smooth' });
    }
  };

  // --- FILTER & GRID VIEW ---
  window.applyFiltersAndSort = function () {
    const language = document.getElementById('language-filter')?.value || 'All';
    const era = document.getElementById('era-filter')?.value || 'All';
    const sortCriteria = document.getElementById('sort-filter')?.value || 'Popular';
    let list = [...globalItems];

    if (currentSearch) {
      const tokens = currentSearch.toLowerCase().trim().split(/\s+/).filter(Boolean);
      if (searchFilterMode === 'title') {
        list = list.filter((item) => tokens.some((t) => toSafeStr(item.title).includes(t)));
      } else if (searchFilterMode === 'topic') {
        list = list.filter((item) => {
          const s = `${toSafeStr(item.subject)} ${toSafeStr(item.description)} ${toSafeStr(item.genre)}`;
          return tokens.some((t) => s.includes(t));
        });
      }
    }

    if (language !== 'All') {
      list = list.filter((item) => {
        const l = toSafeStr(item.language), s = toSafeStr(item.subject), t = toSafeStr(item.title);
        if (language === 'Hindi') return l.includes('hindi') || s.includes('hindi') || s.includes('india') || t.includes('mahabharat') || t.includes('ramayan') || t.includes('harishchandra');
        if (language === 'German') return l.includes('german') || s.includes('german') || t.includes('caligari') || t.includes('metropolis') || t.includes('nosferatu') || t.includes('m -');
        if (language === 'French') return l.includes('french') || s.includes('french') || t.includes('moon') || t.includes('melies') || t.includes('charade');
        if (language === 'Russian') return l.includes('russian') || s.includes('soviet') || s.includes('russian') || t.includes('potemkin');
        if (language === 'Silent') return l.includes('silent') || item.genre === 'silent' || (parseInt(item.year, 10) && parseInt(item.year, 10) < 1930);
        if (language === 'English') return l.includes('english') || (!l.includes('hindi') && !l.includes('german') && !l.includes('french') && !l.includes('russian'));
        return true;
      });
    }

    if (era !== 'All') {
      list = list.filter((item) => {
        const yr = parseInt(item.year, 10);
        if (!yr) return false;
        if (era === 'Silent') return yr < 1930;
        if (era === 'Golden') return yr >= 1930 && yr <= 1950;
        if (era === 'Silver') return yr > 1950 && yr <= 1970;
        if (era === 'ModernRetro') return yr > 1970;
        return true;
      });
    }

    if (currentSearch && sortCriteria === 'Popular') {
      list.sort((a, b) => calculateSearchRelevance(b, currentSearch) - calculateSearchRelevance(a, currentSearch) || (b.downloads || 0) - (a.downloads || 0));
    } else if (sortCriteria === 'Alpha') {
      list.sort((a, b) => String(a.title).localeCompare(String(b.title)));
    } else if (sortCriteria === 'Newest') {
      list.sort((a, b) => (parseInt(b.year, 10) || 0) - (parseInt(a.year, 10) || 0));
    } else if (sortCriteria === 'Oldest') {
      list.sort((a, b) => (parseInt(a.year, 10) || 9999) - (parseInt(b.year, 10) || 9999));
    } else {
      list.sort((a, b) => (b.downloads || 0) - (a.downloads || 0));
    }

    const counterEl = document.getElementById('results-counter');
    if (counterEl) counterEl.textContent = String(list.length);
    const resetBtn = document.getElementById('reset-filters-btn');
    if (resetBtn) resetBtn.classList.toggle('hidden', !(language !== 'All' || era !== 'All' || sortCriteria !== 'Popular' || searchFilterMode !== 'all'));
    renderGrid(list);
  };

  window.resetFilters = function () {
    const langEl = document.getElementById('language-filter');
    const eraEl = document.getElementById('era-filter');
    const sortEl = document.getElementById('sort-filter');
    if (langEl) langEl.value = 'All';
    if (eraEl) eraEl.value = 'All';
    if (sortEl) sortEl.value = 'Popular';
    searchFilterMode = 'all';
    applyFiltersAndSort();
  };

  function renderGrid(items) {
    if (!mediaGrid) return;
    if (items.length === 0) {
      mediaGrid.innerHTML = `
        <div class="col-span-full flex flex-col items-center justify-center h-64 text-gray-400 glass-panel rounded-3xl p-6 text-center">
          <i data-feather="film" class="w-12 h-12 mb-3 text-gray-600"></i>
          <p class="text-sm font-semibold">${currentSearch ? `No titles found matching "${cleanText(currentSearch)}"` : currentCategory === 'My List' ? 'No items in your favourites yet.' : 'No movie titles found matching current filters.'}</p>
          ${currentSearch ? `
            <div class="flex items-center gap-2 mt-4">
              <button type="button" onclick="setSearchFilterMode('all')" class="rs-tap px-4 py-2 rounded-full bg-gray-900 border border-gray-800 hover:border-red-600 text-gray-200 text-xs font-bold transition-all">Try All Matches</button>
              <button type="button" onclick="clearSearch('main')" class="rs-tap px-4 py-2 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-all">Clear Search</button>
            </div>` : ''}
        </div>`;
      window.feather.replace();
      return;
    }

    mediaGrid.innerHTML = items
      .map((item) => {
        const cleanT = cleanText(item.title);
        const isFav = watchlist.some((w) => w.identifier === item.identifier);
        let matchBadge = '';
        if (currentSearch) {
          const matchInfo = getSearchMatchReason(item, currentSearch);
          if (matchInfo?.type === 'exact') matchBadge = '<span class="bg-red-600 text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded shadow">Exact Title</span>';
          else if (matchInfo?.type === 'title') matchBadge = '<span class="bg-red-950/90 text-red-300 border border-red-800/80 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow">Title Match</span>';
          else if (matchInfo?.type === 'topic') matchBadge = '<span class="bg-emerald-950/90 text-emerald-300 border border-emerald-800/80 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow">Topic / Cast</span>';
          else matchBadge = '<span class="bg-gray-800/90 text-gray-300 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-gray-700">Archive Match</span>';
        }

        return `
          <div class="group relative flex flex-col animate-fade-in">
            <div class="relative aspect-[2/3] w-full overflow-hidden rounded-2xl bg-gray-900 shadow-xl border border-gray-900 group-hover:border-red-600/50 transition-colors">
              <button type="button" onclick="openDetails('${escapeAttribute(item.identifier)}')" aria-label="Watch ${cleanT}" class="w-full h-full block bg-transparent border-0 p-0 text-left cursor-pointer">
                <img src="https://archive.org/services/img/${encodeURIComponent(item.identifier)}" onerror="handleImageError(this)" decoding="async" class="w-full h-full object-cover transition-all duration-500 group-hover:scale-105" loading="lazy" alt="${cleanT}" />
                <div class="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/20 to-transparent opacity-90"></div>
                ${matchBadge ? `<div class="absolute top-2.5 left-2.5 z-10">${matchBadge}</div>` : ''}
                <div class="absolute bottom-0 left-0 w-full p-3 flex flex-col">
                  <h4 class="text-xs sm:text-sm font-bold truncate text-gray-200 group-hover:text-white" title="${cleanT}">${cleanT}</h4>
                  <div class="flex items-center justify-between text-[10px] sm:text-xs text-gray-300 mt-0.5">
                    <span class="truncate">${cleanText(item.language || item.year || 'Classic')}</span>
                    <span class="text-emerald-400 font-bold shrink-0">HD</span>
                  </div>
                </div>
              </button>
              <button type="button" onclick="toggleWatchlist('${escapeAttribute(item.identifier)}', event)" aria-label="${isFav ? 'Remove' : 'Add'} ${cleanT} ${isFav ? 'from' : 'to'} Favourites" class="rs-tap-sq absolute top-1 right-1 rounded-full bg-gray-950/85 border border-gray-800 text-gray-200 hover:text-white z-10 flex items-center justify-center" title="Save to Favourites">
                <i data-feather="heart" class="w-4 h-4 ${isFav ? 'text-red-500' : ''}"></i>
              </button>
            </div>
          </div>`;
      })
      .join('');
    window.feather.replace();
  }

  // --- DETAILS, EPISODE METADATA & PLAYER ---
  function renderDetailsMeta(item) {
    if (!detailsMetaContainer) return;
    const isFav = watchlist.some((w) => w.identifier === item.identifier);
    detailsMetaContainer.innerHTML = `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <h3 class="font-black text-2xl lg:text-3xl text-white tracking-tight font-cinzel">${cleanText(item.title)}</h3>
        <button type="button" onclick="toggleWatchlist('${escapeAttribute(item.identifier)}', event)" aria-label="${isFav ? 'Remove from Favourites' : 'Add to Favourites'}" class="rs-tap inline-flex items-center gap-2 bg-gray-900 border border-gray-800 text-gray-100 px-4 py-2 rounded-full font-bold text-xs uppercase hover:bg-gray-800 transition-colors shrink-0">
          <i data-feather="${isFav ? 'check' : 'heart'}" class="w-4 h-4 ${isFav ? 'text-emerald-400' : 'text-red-500'}"></i>
          <span>${isFav ? 'In Favourites' : 'Add to Favourites'}</span>
        </button>
      </div>
      <div class="flex flex-wrap items-center gap-2.5 text-xs text-gray-300 mb-4">
        <span class="bg-gray-950 px-3 py-1 rounded-lg text-white font-bold border border-gray-800">${cleanText(item.language || 'Multi-Lang')}</span>
        <span class="bg-gray-950 px-3 py-1 rounded-lg text-white font-bold border border-gray-800">${cleanText(item.year || 'Archive Classic')}</span>
        <span class="text-emerald-400 font-bold">HD 1080p</span>
        <span>•</span>
        <span>${(Number(item.downloads) || 0).toLocaleString()} Streams</span>
      </div>
      <p class="text-sm leading-relaxed text-gray-300 max-w-4xl">${cleanText(item.description || 'Public domain film record indexed directly from Internet Archive.')}</p>`;
    window.feather.replace();
  }

  async function openDetails(identifier, pushHistory = true) {
    activeIdentifier = identifier;
    const item =
      globalItems.find((i) => i.identifier === identifier) ||
      continueWatchingList.find((h) => h.identifier === identifier) ||
      watchlist.find((w) => w.identifier === identifier) ||
      CURATED_ARCHIVE_SEEDS.find((s) => s.identifier === identifier) ||
      { identifier, title: identifier };

    saveToContinueWatching(item);
    if (pushHistory) {
      history.pushState({ view: 'details', identifier }, '', `#watch/${encodeURIComponent(identifier)}`);
    }

    document.body.style.overflow = 'hidden';
    homeView.classList.add('hidden');
    mainFooter.classList.add('hidden');
    detailsView.classList.remove('hidden');
    detailsView.scrollTop = 0;

    detailsHeaderTitle.textContent = item.title || identifier;
    detailsPlayerContainer.innerHTML = `
      <div class="w-full h-full flex flex-col items-center justify-center bg-gray-950 text-gray-300 p-4 text-center">
        <i data-feather="loader" class="w-10 h-10 animate-spin text-red-600 mb-3"></i>
        <span class="text-xs font-bold uppercase tracking-widest">Loading video metadata &amp; episodes...</span>
      </div>`;
    window.feather.replace();

    renderDetailsMeta(item);
    await loadMetadataAndEpisodes(identifier, item);
    fetchRelated(item);
  }
  window.openDetails = openDetails;

  function formatEpisodeLabel(filename, idx) {
    const base = String(filename || '').split('/').pop().replace(/\.(mp4|webm|ogv|m4v)$/i, '').replace(/\.ia$/i, '');
    const cleaned = base.replace(/[_-]+/g, ' ').trim();
    return cleaned ? `Ep ${idx + 1}: ${cleaned}` : `Part ${idx + 1}`;
  }

  async function loadMetadataAndEpisodes(identifier, item) {
    let files = [];
    if (metadataCache.has(identifier)) {
      files = metadataCache.get(identifier);
    } else {
      try {
        const metaCtrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const metaTimer = metaCtrl ? setTimeout(() => metaCtrl.abort(), 12000) : null;
        const res = await fetch(`https://archive.org/metadata/${encodeURIComponent(identifier)}`, metaCtrl ? { signal: metaCtrl.signal } : {});
        if (metaTimer) clearTimeout(metaTimer);
        if (res.ok) {
          const data = await res.json();
          const all = Array.isArray(data.files) ? data.files : [];
          const videoFiles = all.filter((f) => f && f.name && /\.(mp4|webm|ogv|m4v)$/i.test(f.name));
          // Deduplicate .ia.mp4 derivative when an original .mp4 with same stem exists
          const byStem = new Map();
          videoFiles.forEach((f) => {
            const isDerivative = /\.ia\.mp4$/i.test(f.name) || f.source === 'derivative';
            const stem = f.name.replace(/\.ia\.mp4$/i, '').replace(/\.(mp4|webm|ogv|m4v)$/i, '');
            const prev = byStem.get(stem);
            if (!prev || (prev.isDerivative && !isDerivative)) {
              byStem.set(stem, { file: f, isDerivative });
            }
          });
          files = Array.from(byStem.values()).map((x) => x.file);
          files.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
          metadataCache.set(identifier, files);
        }
      } catch (e) {}
    }

    if (files.length > 0) {
      activeEpisodesList = files.map((f, idx) => ({
        index: idx,
        filename: f.name,
        title: files.length === 1 ? (item.title || formatEpisodeLabel(f.name, idx)) : formatEpisodeLabel(f.name, idx),
        size: f.size ? `${Math.round(Number(f.size) / (1024 * 1024))} MB` : '',
      }));
      playerMode = 'direct';
    } else {
      activeEpisodesList = [{ index: 0, filename: '', title: item.title || identifier, size: '' }];
      playerMode = 'embed';
    }

    currentEpisodeIndex = 0;
    renderEpisodeToolbar();
    syncPlayerModeButtons();
    loadEpisodeStream(0);
  }

  function renderEpisodeToolbar() {
    if (!episodeControlsBody || !episodeSelectDropdown || !hotstarCardsContainer) return;
    const count = activeEpisodesList.length;
    if (episodeCountBadge) {
      episodeCountBadge.textContent = count > 1 ? `${count} Episodes / Parts` : 'Feature Stream';
    }
    if (count <= 1) {
      episodeControlsBody.classList.add('hidden');
      episodeControlsBody.classList.remove('flex');
      return;
    }

    episodeControlsBody.classList.remove('hidden');
    episodeControlsBody.classList.add('flex');

    episodeSelectDropdown.innerHTML = activeEpisodesList
      .map((ep, idx) => `<option value="${idx}" ${idx === currentEpisodeIndex ? 'selected' : ''}>${cleanText(ep.title)}</option>`)
      .join('');

    const thumbUrl = `https://archive.org/services/img/${encodeURIComponent(activeIdentifier)}`;
    hotstarCardsContainer.innerHTML = activeEpisodesList
      .slice(0, 60)
      .map((ep, idx) => {
        const active = idx === currentEpisodeIndex;
        return `
          <button
            type="button"
            onclick="handleEpisodeSelect(${idx})"
            aria-label="Play ${cleanText(ep.title)}"
            class="rs-tap shrink-0 w-40 rounded-2xl overflow-hidden border text-left transition-all bg-gray-900 ${active ? 'border-red-600 ring-2 ring-red-600/60' : 'border-gray-800 hover:border-gray-600'}"
          >
            <div class="relative aspect-video w-full bg-black overflow-hidden">
              <img src="${thumbUrl}" onerror="handleImageError(this)" alt="" class="w-full h-full object-cover opacity-80" />
              <span class="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded text-[10px] font-black uppercase ${active ? 'bg-red-600 text-white' : 'bg-gray-950/90 text-gray-200'}">${active ? 'Playing' : `Ep ${idx + 1}`}</span>
            </div>
            <div class="p-2">
              <p class="text-xs font-bold text-gray-100 truncate">${cleanText(ep.title)}</p>
              ${ep.size ? `<span class="text-[10px] text-gray-400">${cleanText(ep.size)}</span>` : ''}
            </div>
          </button>`;
      })
      .join('');

    updateEpisodeNavButtons();
  }

  function updateEpisodeNavButtons() {
    if (prevEpBtn) prevEpBtn.disabled = currentEpisodeIndex <= 0;
    if (nextEpBtn) nextEpBtn.disabled = currentEpisodeIndex >= activeEpisodesList.length - 1;
  }

  window.handleEpisodeSelect = function (indexStr) {
    const idx = parseInt(indexStr, 10);
    if (isNaN(idx) || idx < 0 || idx >= activeEpisodesList.length) return;
    currentEpisodeIndex = idx;
    if (episodeSelectDropdown) episodeSelectDropdown.value = String(idx);
    renderEpisodeToolbar();
    loadEpisodeStream(idx);

    const parentItem =
      globalItems.find((i) => i.identifier === activeIdentifier) ||
      continueWatchingList.find((h) => h.identifier === activeIdentifier) ||
      CURATED_ARCHIVE_SEEDS.find((s) => s.identifier === activeIdentifier);
    if (parentItem && activeEpisodesList[idx]) {
      saveToContinueWatching(parentItem, activeEpisodesList[idx].title);
    }
  };

  window.navigateEpisode = function (direction) {
    const newIdx = currentEpisodeIndex + direction;
    if (newIdx >= 0 && newIdx < activeEpisodesList.length) handleEpisodeSelect(newIdx);
  };

  function loadEpisodeStream(index) {
    const episode = activeEpisodesList[index];
    if (!episode) return;
    const playingTitleEl = document.getElementById('current-playing-title');
    if (playingTitleEl) playingTitleEl.textContent = `Now Playing: ${episode.title}`;

    if (playerMode === 'embed' || !episode.filename || !episode.filename.match(/\.(mp4|webm|ogv|m4v)$/i)) {
      loadEmbedPlayer(activeIdentifier, episode.filename || null);
      return;
    }

    const encodedFilename = episode.filename.split('/').map(encodeURIComponent).join('/');
    const streamUrl = `https://archive.org/download/${encodeURIComponent(activeIdentifier)}/${encodedFilename}`;

    detailsPlayerContainer.innerHTML = `
      <video
        id="main-video-player"
        controls
        autoplay
        playsinline
        class="w-full h-full absolute inset-0 bg-black object-contain"
        controlsList="nodownload"
        onerror="handleVideoStreamError(${index})"
      >
        <source src="${streamUrl}" />
        Your device does not support HTML5 video playback.
      </video>`;
  }

  function loadEmbedPlayer(identifier, filename = null) {
    let embedUrl = `https://archive.org/embed/${encodeURIComponent(identifier)}?autoplay=1`;
    if (filename) {
      const encodedFilename = filename.split('/').map(encodeURIComponent).join('/');
      embedUrl = `https://archive.org/embed/${encodeURIComponent(identifier)}/${encodedFilename}?autoplay=1`;
    }
    detailsPlayerContainer.innerHTML = `
      <iframe
        id="main-embed-player"
        title="RetroStream Player"
        src="${embedUrl}"
        class="w-full h-full border-0 absolute inset-0 rounded-3xl"
        allow="autoplay; fullscreen"
        allowfullscreen
      ></iframe>`;
  }

  window.handleVideoStreamError = function (index) {
    const episode = activeEpisodesList[index];
    loadEmbedPlayer(activeIdentifier, episode ? episode.filename : null);
  };

  function syncPlayerModeButtons() {
    const directBtn = document.getElementById('player-mode-direct');
    const embedBtn = document.getElementById('player-mode-embed');
    if (playerMode === 'direct') {
      if (directBtn) directBtn.className = 'rs-tap px-3 py-2 rounded-lg bg-red-600 text-white transition-all';
      if (embedBtn) embedBtn.className = 'rs-tap px-3 py-2 rounded-lg text-gray-300 hover:text-white transition-all';
    } else {
      if (embedBtn) embedBtn.className = 'rs-tap px-3 py-2 rounded-lg bg-red-600 text-white transition-all';
      if (directBtn) directBtn.className = 'rs-tap px-3 py-2 rounded-lg text-gray-300 hover:text-white transition-all';
    }
  }

  window.setPlayerMode = function (mode) {
    playerMode = mode;
    syncPlayerModeButtons();
    if (mode === 'direct') {
      loadEpisodeStream(currentEpisodeIndex);
    } else {
      const ep = activeEpisodesList[currentEpisodeIndex];
      loadEmbedPlayer(activeIdentifier, ep ? ep.filename : null);
    }
  };

  window.setVideoSpeed = function (speed) {
    const video = document.getElementById('main-video-player');
    if (video) video.playbackRate = speed;
    document.querySelectorAll('.speed-btn').forEach((btn) => {
      const isSelected = parseFloat(btn.textContent) === speed || (speed === 1.0 && btn.textContent.trim() === 'Normal');
      btn.className = isSelected
        ? 'speed-btn rs-tap-sq px-3 py-2 text-xs bg-red-600/20 border border-red-600 rounded-lg text-red-400 font-bold transition-colors'
        : 'speed-btn rs-tap-sq px-3 py-2 text-xs bg-gray-950 border border-gray-800 hover:border-red-600 rounded-lg text-gray-300 font-medium transition-colors';
    });
  };

  // --- FULLSCREEN IN PLAYER ---
  function updateFullscreenLabel() {
    const active = Boolean(document.fullscreenElement || document.webkitFullscreenElement || isPseudoFullscreen);
    const lbl = document.getElementById('player-fullscreen-label');
    if (lbl) lbl.textContent = active ? 'Exit Fullscreen' : 'Fullscreen';
  }

  function exitFullscreenIfActive() {
    let handled = false;
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (exit) exit.call(document);
      handled = true;
    }
    if (isPseudoFullscreen && detailsPlayerContainer) {
      detailsPlayerContainer.classList.remove('rs-pseudo-fs');
      const exitBtn = document.getElementById('rs-fs-exit-float');
      if (exitBtn) exitBtn.remove();
      isPseudoFullscreen = false;
      handled = true;
    }
    if (handled && window.RetroNative && typeof window.RetroNative.exitFullscreenOrientation === 'function') {
      window.RetroNative.exitFullscreenOrientation();
    }
    updateFullscreenLabel();
    return handled;
  }

  window.togglePlayerFullscreen = function () {
    if (exitFullscreenIfActive()) return;
    const container = detailsPlayerContainer;
    if (!container) return;

    if (window.RetroNative && typeof window.RetroNative.enterFullscreenOrientation === 'function') {
      window.RetroNative.enterFullscreenOrientation();
    }

    const req = container.requestFullscreen || container.webkitRequestFullscreen;
    if (req) {
      try {
        const p = req.call(container);
        if (p && typeof p.then === 'function') {
          p.then(updateFullscreenLabel).catch(() => enablePseudoFullscreen(container));
          return;
        }
        updateFullscreenLabel();
        return;
      } catch (e) {}
    }
    enablePseudoFullscreen(container);
  };

  function enablePseudoFullscreen(container) {
    isPseudoFullscreen = true;
    container.classList.add('rs-pseudo-fs');
    if (!document.getElementById('rs-fs-exit-float')) {
      const btn = document.createElement('button');
      btn.id = 'rs-fs-exit-float';
      btn.type = 'button';
      btn.textContent = 'Exit Fullscreen';
      btn.setAttribute('aria-label', 'Exit Fullscreen');
      btn.className = 'rs-tap fixed top-3 right-3 z-[9999] px-4 py-2 rounded-full bg-gray-950/90 border border-red-600 text-white text-xs font-bold shadow-xl';
      btn.onclick = () => exitFullscreenIfActive();
      container.appendChild(btn);
    }
    updateFullscreenLabel();
  }

  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && window.RetroNative && typeof window.RetroNative.exitFullscreenOrientation === 'function') {
      window.RetroNative.exitFullscreenOrientation();
    }
    updateFullscreenLabel();
  });

  // --- CONTEXTUAL "MORE LIKE THIS" RECOMMENDATIONS ---
  async function fetchRelated(currentItem) {
    const grid = document.getElementById('related-media-grid');
    const criteriaEl = document.getElementById('related-criteria-badge');
    if (!grid) return;

    grid.innerHTML = '<div class="col-span-full py-4 text-xs text-gray-400 flex items-center gap-2"><i data-feather="loader" class="w-4 h-4 animate-spin text-red-500"></i> Finding contextual matches...</div>';
    window.feather.replace();

    const title = currentItem.title || '';
    const activeId = currentItem.identifier;
    const genre = toSafeStr(currentItem.genre);
    const language = toSafeStr(currentItem.language);
    const isDevotional = currentItem.isDevotional || genre === 'devotional' || toSafeStr(title).includes('mahabharat') || toSafeStr(title).includes('ramayan');

    if (criteriaEl) {
      if (isDevotional) criteriaEl.innerHTML = '<span class="bg-red-950/70 border border-red-800/60 text-red-300 px-2.5 py-0.5 rounded-full">Devotional &amp; Epic Heritage</span>';
      else if (genre) criteriaEl.innerHTML = `<span class="bg-gray-900 border border-gray-800 text-gray-300 px-2.5 py-0.5 rounded-full uppercase">${cleanText(genre)} Genre</span>`;
      else criteriaEl.innerHTML = '<span class="bg-gray-900 border border-gray-800 text-gray-300 px-2.5 py-0.5 rounded-full">Era &amp; Theme Match</span>';
    }

    const keywords = extractSignificantKeywords(title);
    function scoreRelatedness(candidate) {
      let score = 0;
      const cTitle = toSafeStr(candidate.title), cSubject = toSafeStr(candidate.subject), cGenre = toSafeStr(candidate.genre), cLang = toSafeStr(candidate.language);
      keywords.forEach((kw) => { if (cTitle.includes(kw)) score += 40; });
      if (isDevotional && (candidate.isDevotional || cSubject.includes('devotional') || cSubject.includes('mythology') || cTitle.includes('mahabharat') || cTitle.includes('ramayan') || cTitle.includes('harishchandra'))) score += 50;
      else if (genre && (cGenre === genre || cSubject.includes(genre))) score += 35;
      if (language && cLang.includes(language)) score += 25;
      if (currentItem.year && candidate.year) {
        const yrDiff = Math.abs(parseInt(currentItem.year, 10) - parseInt(candidate.year, 10));
        if (!isNaN(yrDiff) && yrDiff <= 10) score += 15;
      }
      return score;
    }

    try {
      const prefixClauses = keywords.map((kw) => `title:(${kw}*)`).join(' OR ');
      const queryParts = [prefixClauses];
      if (isDevotional) queryParts.push('subject:(mahabharat OR ramayan OR devotional OR mythology)');
      else if (genre) queryParts.push(`subject:(${genre})`);
      if (language && language !== 'english' && language !== 'multi-lang') queryParts.push(`language:(${language})`);

      const url = `https://archive.org/advancedsearch.php?q=mediatype:movies AND (${queryParts.filter(Boolean).join(' OR ')})&fl[]=identifier&fl[]=title&fl[]=year&fl[]=downloads&fl[]=subject&fl[]=language&sort[]=downloads+desc&rows=15&output=json`;
      const res = await fetch(url);
      const data = await res.json();
      let docs = (data.response?.docs || []).filter((d) => d.identifier !== activeId);

      if (docs.length < 5) {
        CURATED_ARCHIVE_SEEDS.filter((s) => s.identifier !== activeId && scoreRelatedness(s) > 10).forEach((s) => {
          if (!docs.some((d) => d.identifier === s.identifier)) docs.push(s);
        });
      }
      docs.sort((a, b) => scoreRelatedness(b) - scoreRelatedness(a));
      if (docs.length === 0) docs = CURATED_ARCHIVE_SEEDS.filter((s) => s.identifier !== activeId).sort((a, b) => scoreRelatedness(b) - scoreRelatedness(a));
      renderRelatedCards(docs.slice(0, 5), currentItem);
    } catch (e) {
      const fallback = CURATED_ARCHIVE_SEEDS.filter((s) => s.identifier !== activeId).sort((a, b) => scoreRelatedness(b) - scoreRelatedness(a)).slice(0, 5);
      renderRelatedCards(fallback, currentItem);
    }
  }

  function renderRelatedCards(items, parentItem) {
    const grid = document.getElementById('related-media-grid');
    if (!grid) return;
    if (!items || items.length === 0) {
      grid.innerHTML = '<div class="col-span-full text-xs text-gray-500">No related titles found.</div>';
      return;
    }

    grid.innerHTML = items
      .map((item) => {
        const cleanT = cleanText(item.title);
        let relationBadge = item.year || 'Classic';
        if (parentItem) {
          const parentDev = parentItem.isDevotional || toSafeStr(parentItem.genre) === 'devotional';
          const itemDev = item.isDevotional || toSafeStr(item.genre) === 'devotional' || toSafeStr(item.subject).includes('devotional');
          if (parentDev && itemDev) relationBadge = 'Epic Heritage';
          else if (parentItem.genre && item.genre && parentItem.genre === item.genre) relationBadge = item.genre.toUpperCase();
          else if (parentItem.language && item.language && parentItem.language === item.language) relationBadge = item.language;
        }
        return `
          <button type="button" onclick="openDetails('${escapeAttribute(item.identifier)}')" aria-label="Watch related title ${cleanT}" class="cursor-pointer group bg-gray-900 border border-gray-800 hover:border-red-600 rounded-2xl p-2.5 transition-all text-left">
            <div class="aspect-[2/3] w-full rounded-xl overflow-hidden bg-gray-950 mb-2 relative">
              <img src="https://archive.org/services/img/${encodeURIComponent(item.identifier)}" onerror="handleImageError(this)" alt="${cleanT}" class="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              <div class="absolute top-1.5 left-1.5 bg-gray-950/85 border border-gray-800 text-red-400 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">${cleanText(relationBadge)}</div>
            </div>
            <h5 class="text-xs font-bold text-gray-200 group-hover:text-white truncate" title="${cleanT}">${cleanT}</h5>
            <span class="text-[10px] text-gray-400">${cleanText(item.year || 'Classic')}</span>
          </button>`;
      })
      .join('');
    window.feather.replace();
  }

  // --- SCROLL TO TOP ---
  function setupScrollToTopListener() {
    const topBtn = document.getElementById('back-to-top-btn');
    const detailsEl = document.getElementById('details-view');
    if (!topBtn) return;

    function updateVisibility() {
      const isDetailsOpen = detailsEl && !detailsEl.classList.contains('hidden');
      const pos = isDetailsOpen ? detailsEl.scrollTop : window.pageYOffset || document.documentElement.scrollTop;
      topBtn.classList.toggle('btn-visible', pos > 300);
      topBtn.classList.toggle('btn-hidden', pos <= 300);
    }

    window.addEventListener('scroll', updateVisibility, { passive: true });
    if (detailsEl) detailsEl.addEventListener('scroll', updateVisibility, { passive: true });
  }

  window.scrollToTopSmooth = function () {
    if (detailsView && !detailsView.classList.contains('hidden')) detailsView.scrollTo({ top: 0, behavior: 'smooth' });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- 18+ STARTUP AGE VERIFICATION GATE ---
  let isAgeGateVerifiedThisLaunch = false;
  try {
    isAgeGateVerifiedThisLaunch =
      (typeof sessionStorage !== 'undefined' && sessionStorage.getItem('retrostream_age_18_session') === '1') ||
      Boolean(window.RetroNative && typeof window.RetroNative.isAgeGatePassed === 'function' && window.RetroNative.isAgeGatePassed());
  } catch (e) {}

  function setAppShellHiddenForAgeGate(hidden) {
    const navEl = document.querySelector('nav[aria-label="Primary Navigation"]');
    [navEl, homeView, mainFooter].forEach((el) => {
      if (!el) return;
      if (hidden) el.setAttribute('aria-hidden', 'true');
      else el.removeAttribute('aria-hidden');
    });
  }

  function showAgeGateModal() {
    const modal = document.getElementById('age-gate-modal');
    if (!modal || isAgeGateVerifiedThisLaunch) return;
    setAppShellHiddenForAgeGate(true);
    modal.classList.remove('hidden');
    window.handleAgeCheckboxChange();
    const cb = document.getElementById('age-gate-checkbox');
    if (cb) cb.focus({ preventScroll: true });
  }

  window.handleAgeCheckboxChange = function () {
    const cb = document.getElementById('age-gate-checkbox');
    const btn = document.getElementById('age-gate-enter-btn');
    const err = document.getElementById('age-gate-error');
    const checked = Boolean(cb && cb.checked);
    if (checked && err) err.classList.add('hidden');
    if (btn) {
      btn.className = checked
        ? 'rs-tap w-full py-3.5 px-6 rounded-full font-bold text-xs sm:text-sm uppercase tracking-wider bg-red-600 hover:bg-red-700 text-white border border-red-500 transition-all shadow-xl'
        : 'rs-tap w-full py-3.5 px-6 rounded-full font-bold text-xs sm:text-sm uppercase tracking-wider bg-gray-800 text-gray-300 border border-gray-700 transition-all shadow-xl';
    }
  };

  window.submitAgeGate = function () {
    const cb = document.getElementById('age-gate-checkbox');
    const err = document.getElementById('age-gate-error');
    const modal = document.getElementById('age-gate-modal');
    if (!cb || !cb.checked) {
      if (err) err.classList.remove('hidden');
      if (cb) cb.focus({ preventScroll: true });
      return false;
    }
    isAgeGateVerifiedThisLaunch = true;
    try { if (typeof sessionStorage !== 'undefined') sessionStorage.setItem('retrostream_age_18_session', '1'); } catch (e) {}
    try { if (window.RetroNative && typeof window.RetroNative.setAgeGatePassed === 'function') window.RetroNative.setAgeGatePassed(true); } catch (e) {}
    savePersistentItem('retrostream_age_18_last_accepted', String(Date.now()));
    if (modal) modal.classList.add('hidden');
    setAppShellHiddenForAgeGate(false);
    if (APP_VARIANT === 'android-tv') {
      const heroBtn = document.getElementById('hero-play-btn');
      if (heroBtn) heroBtn.focus({ preventScroll: true });
    }
    return true;
  };

  // --- REMOTE / D-PAD & ANDROID BACK / MEDIA KEYS ---
  function getFocusableControls() {
    const ageModal = document.getElementById('age-gate-modal');
    let scope = document.body;
    if (ageModal && !ageModal.classList.contains('hidden')) {
      scope = ageModal;
    } else if (detailsView && !detailsView.classList.contains('hidden')) {
      scope = detailsView;
    }
    const all = scope.querySelectorAll('button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), [tabindex="0"]');
    const visible = [];
    for (let i = 0; i < all.length; i++) {
      const el = all[i];
      if (el.closest('.hidden')) continue;
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) visible.push({ el, r });
    }
    return visible;
  }

  function moveFocusDirection(dir) {
    const items = getFocusableControls();
    if (!items.length) return;
    const active = document.activeElement;
    const cur = items.find((x) => x.el === active);
    if (!cur) {
      const heroBtn = document.getElementById('hero-play-btn');
      const initialTarget = (heroBtn && items.some((x) => x.el === heroBtn)) ? heroBtn : items[0].el;
      initialTarget.focus();
      initialTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      return;
    }
    const cx = cur.r.left + cur.r.width / 2;
    const cy = cur.r.top + cur.r.height / 2;
    let best = null;
    let bestScore = Infinity;

    for (let i = 0; i < items.length; i++) {
      const cand = items[i];
      if (cand.el === cur.el) continue;
      const nx = cand.r.left + cand.r.width / 2;
      const ny = cand.r.top + cand.r.height / 2;
      const dx = nx - cx;
      const dy = ny - cy;
      if (dir === 'right' && dx <= 8) continue;
      if (dir === 'left' && dx >= -8) continue;
      if (dir === 'down' && dy <= 8) continue;
      if (dir === 'up' && dy >= -8) continue;

      const primary = dir === 'left' || dir === 'right' ? Math.abs(dx) : Math.abs(dy);
      const cross = dir === 'left' || dir === 'right' ? Math.abs(dy) : Math.abs(dx);
      const score = primary + cross * 2.5;
      if (score < bestScore) {
        bestScore = score;
        best = cand.el;
      }
    }
    if (best) {
      best.focus({ preventScroll: true });
      best.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    }
  }

  window.__retroMediaKey = function (keyCode) {
    const v = document.getElementById('main-video-player');
    if (keyCode === 87) { window.navigateEpisode(1); return true; }
    if (keyCode === 88) { window.navigateEpisode(-1); return true; }
    if (!v) return false;
    if (keyCode === 85) { if (v.paused) v.play(); else v.pause(); return true; }
    if (keyCode === 126) { v.play(); return true; }
    if (keyCode === 127) { v.pause(); return true; }
    if (keyCode === 90) { v.currentTime += 10; return true; }
    if (keyCode === 89) { v.currentTime = Math.max(0, v.currentTime - 10); return true; }
    return false;
  };

  window.__retroHandleBack = function () {
    const ageModal = document.getElementById('age-gate-modal');
    if (ageModal && !ageModal.classList.contains('hidden')) return 'EXIT';
    if (exitFullscreenIfActive()) return 'HANDLED';
    if (detailsView && !detailsView.classList.contains('hidden')) {
      closeDetailsView(true);
      return 'HANDLED';
    }
    if (currentSearch) {
      window.clearSearch('main');
      return 'HANDLED';
    }
    if (currentCategory !== 'Home') {
      window.setCategory('Home');
      return 'HANDLED';
    }
    return 'EXIT';
  };

  // --- BOOTSTRAP ---
  document.addEventListener('DOMContentLoaded', () => {
    desktopCatContainer = document.getElementById('desktop-categories');
    mobileCatContainer = document.getElementById('mobile-categories');
    billboardHero = document.getElementById('billboard-hero');
    ottRailsFeed = document.getElementById('ott-rails-feed');
    filterBar = document.getElementById('filter-bar');
    gridViewSection = document.getElementById('grid-view-section');
    mediaGrid = document.getElementById('media-grid');
    gridTitle = document.getElementById('grid-title');
    homeView = document.getElementById('home-view');
    detailsView = document.getElementById('details-view');
    mainFooter = document.getElementById('main-footer');
    detailsHeaderTitle = document.getElementById('details-header-title');
    detailsPlayerContainer = document.getElementById('details-player-container');
    detailsMetaContainer = document.getElementById('details-meta-container');
    episodeControlsBody = document.getElementById('episode-controls-body');
    episodeSelectDropdown = document.getElementById('episode-select-dropdown');
    prevEpBtn = document.getElementById('prev-episode-btn');
    nextEpBtn = document.getElementById('next-episode-btn');
    episodeCountBadge = document.getElementById('episode-count-badge');
    hotstarCardsContainer = document.getElementById('hotstar-episode-cards');

    const footerVer = document.getElementById('footer-app-version');
    if (footerVer) footerVer.textContent = `v${APP_VERSION}`;

    loadWatchlistAndContinueWatching();
    applyKidsModeUI();
    setupSearchListeners();
    setupScrollToTopListener();
    renderNavigation();
    renderCategoryFeed('Home', '');

    // Dismiss startup loader cleanly into 18+ government-guideline startup gate (or Home after reload)
    const loader = document.getElementById('startup-loader');
    const loaderReloadBtn = document.getElementById('loader-reload-btn');
    if (loader) {
      if (loaderReloadBtn) {
        setTimeout(() => loaderReloadBtn.classList.remove('hidden'), 2500);
      }
      showAgeGateModal();
      setTimeout(() => {
        loader.classList.add('is-done');
        setTimeout(() => {
          loader.style.display = 'none';
          if (isAgeGateVerifiedThisLaunch && APP_VARIANT === 'android-tv' && (!document.activeElement || document.activeElement === document.body)) {
            const heroBtn = document.getElementById('hero-play-btn');
            if (heroBtn) heroBtn.focus({ preventScroll: true });
          } else {
            const cb = document.getElementById('age-gate-checkbox');
            if (cb && !isAgeGateVerifiedThisLaunch) cb.focus({ preventScroll: true });
          }
        }, 350);
      }, 180);
    } else {
      showAgeGateModal();
    }

    // Real-time background Archive.org sync + Auto-update check
    fetchArchiveData(currentCategory, currentSearch);
    setTimeout(() => window.checkForUpdates(false), 1200);

    window.addEventListener('popstate', (e) => {
      if (detailsView && !detailsView.classList.contains('hidden')) {
        closeDetailsView(false);
      } else if (e.state && e.state.view === 'details' && e.state.identifier) {
        openDetails(e.state.identifier, false);
      }
    });

    if (window.location.hash.startsWith('#watch/')) {
      const hashId = decodeURIComponent(window.location.hash.replace('#watch/', ''));
      if (hashId) openDetails(hashId, false);
    }

    document.addEventListener('keydown', (e) => {
      const activeEl = document.activeElement;
      const tag = activeEl ? activeEl.tagName : '';
      const activeType = activeEl && activeEl.type ? activeEl.type : '';
      const ageModal = document.getElementById('age-gate-modal');
      const ageOpen = Boolean(ageModal && !ageModal.classList.contains('hidden'));
      if (e.key === 'Escape') {
        window.__retroHandleBack();
        return;
      }
      if (ageOpen && activeType === 'checkbox' && e.key === 'Enter') {
        e.preventDefault();
        activeEl.checked = !activeEl.checked;
        window.handleAgeCheckboxChange();
        return;
      }
      if (!ageOpen && e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
        e.preventDefault();
        const targetInput = detailsView.classList.contains('hidden') ? mainSearchInput : detailsSearchInput;
        if (targetInput) targetInput.focus();
        return;
      }
      const isTextControl = tag === 'TEXTAREA' || tag === 'SELECT' || (tag === 'INPUT' && activeType !== 'checkbox');
      if (!isTextControl) {
        if (e.key === 'ArrowRight') { e.preventDefault(); moveFocusDirection('right'); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); moveFocusDirection('left'); }
        else if (e.key === 'ArrowDown') { e.preventDefault(); moveFocusDirection('down'); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); moveFocusDirection('up'); }
      }
    });
  });
})();
