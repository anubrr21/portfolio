window.AB_PROJECTS = [
  {
    id: 'studybud', name: 'StudyBud', tag: 'A place to study together', year: 'Rebuilt Dec 2026', color: '#c6a5ff',
    cats: ['web', 'mobile'],
    live: 'https://studybuddy-theta-seven.vercel.app',
    repo: [['Source', 'https://github.com/anubrr21/Studybud']],
    blurb: 'A study platform rebuilt from a chat app into a whole campus: eight animated places to study in, a focus timer with ghost races, flashcards, a planner, progress reports, and chats that work like a real messenger.',
    points: [
      'Eight study places, from an observatory and a monsoon window to a night train and kite season',
      'Chats and groups with sent, delivered and read ticks, voice messages, polls and shared timers',
      'Focus timer that follows you across pages, spaced-repetition flashcards, planner and insights',
      'Knowledge Galaxy, memory palace, boss battles, duels, live campus and Study Buddies',
      'Installable on phone and desktop with push notifications, a guided tour and an in-app helper'
    ],
    stats: [['8', 'study places'], ['214', 'commits'], ['PWA', 'installable']],
    stack: ['Django 6', 'Django Channels', 'WebSockets', 'Redis', 'PostgreSQL', 'JavaScript', 'PWA'],
    note: 'Signed-in screens show demo students on a local copy.',
    videos: [['demo', 'Walkthrough'], ['places', 'Study places']],
    shots: [['home', 'Home'], ['places', 'Pick where you study'], ['chat', 'Chats with ticks, voice and polls'], ['galaxy', 'Knowledge Galaxy'], ['focus', 'Focus timer'], ['room', 'Study room'], ['insights', 'Insights'], ['planner', 'Planner'], ['campus', 'Live campus'], ['bosses', 'Boss battles'], ['buddy', 'Study Buddies'], ['landing', 'Landing page'], ['mobile', 'On a phone', 'tall']],
    anchor: '.missions .mission:nth-of-type(2) .links'
  },
  {
    id: 'weathergpt', name: 'WeatherGPT', tag: 'A weather assistant for India', year: 'Oct – Dec 2026', color: '#5ee7ff',
    cats: ['web', 'ai', 'mobile'],
    live: 'https://weathergpt-alpha-blue.vercel.app',
    repo: [['Source', 'https://github.com/anubrr21/weatherGPT']],
    blurb: 'Official warnings, several global forecast models and live station readings, explained in plain language for one place and one person, by text or voice.',
    points: [
      'A guided tour on first opening, with voice and text in 13 Indian languages',
      'Installable app with push notifications and a layout made for phones',
      'Rain radar and wind maps, cyclone tracks and live lightning',
      'Accuracy view that scores nine forecast models against what actually happened',
      'Chat by text or voice, trip planner and role workspaces for farm, sea, aviation and more'
    ],
    stats: [['13', 'languages'], ['9', 'models scored'], ['62', 'commits']],
    stack: ['React 19', 'TypeScript', 'Vite', 'Leaflet', 'FastAPI', 'PostgreSQL', 'WebSockets', 'PWA'],
    videos: [['demo', 'Walkthrough'], ['tour', 'Guided tour']],
    shots: [['weather', 'Today'], ['maps', 'Weather map'], ['cyclones', 'Cyclones'], ['lightning', 'Lightning'], ['accuracy', 'Model accuracy'], ['chat', 'Ask in plain words'], ['languages', '13 languages'], ['tour', 'Guided tour'], ['hourly', 'Hour by hour'], ['ten-days', 'Ten days']],
    anchor: '#dp-weathergpt .links'
  },
  {
    id: 'naadi', name: 'NAADI', sub: 'नाड़ी', tag: 'A slime mould stress-tests India’s lifelines', year: 'Dec 2026', color: '#7dffb0',
    cats: ['web', 'ai', 'research'],
    repo: [['Source', 'https://github.com/anubrr21/Naadi']],
    blurb: 'Uses the maths of Physarum polycephalum, the slime mould that finds efficient networks, to grow and break transport networks on real Indian data.',
    points: [
      'Population of India mapped onto hexagonal cells, within 0.33% of the UN estimate',
      'Road graph of 202,239 nodes and 295,545 edges, plus the rail network',
      'Gravity and radiation demand models feeding a Tero adaptive network solver',
      'Reproduces the 2010 Tokyo rail experiment by Tero and colleagues',
      'A living map of Hyderabad running on WebGPU with a WebGL2 fallback'
    ],
    stats: [['1.46 bn', 'people mapped'], ['588,636', 'km of road'], ['62', 'API tests']],
    stack: ['Next.js 16', 'TypeScript', 'FastAPI', 'Python 3.13', 'PostGIS', 'Redis', 'Docker', 'WebGPU', 'MapLibre'],
    note: 'Phases 0 to 3 of the roadmap are done; flood, lifeline and city labs come next.',
    videos: [['demo', 'The network regrowing']],
    shots: [['city', 'Hyderabad, alive'], ['growing', 'Growing'], ['network', 'The settled network'], ['controls', 'Controls'], ['home', 'Home']]
  },
  {
    id: 'vyomira', name: 'Vyomira', sub: 'व्योमिरा', tag: 'A language model built from scratch', year: 'Oct 2026', color: '#8fd3ff',
    cats: ['ai', 'research'],
    repo: [],
    blurb: 'Tokenizer, transformer, training, retrieval and chat interface, all written by hand. A small model that tells stories, uses a calculator and looks things up.',
    points: [
      'Byte-level BPE tokenizer with 4,096 tokens',
      'Transformer with RMSNorm, rotary embeddings, grouped-query attention, SwiGLU and a KV cache',
      'Pretrained on TinyStories, then tuned on about 15,000 generated chats',
      'BM25 retrieval written from scratch over about 235,000 Simple English Wikipedia articles',
      'Calculator tool use, an OpenAI-compatible API, a website widget and a 3D interface'
    ],
    stats: [['5.5M', 'parameters'], ['4,096', 'tokens'], ['235k', 'articles indexed']],
    stack: ['Python', 'PyTorch', 'BPE', 'Transformer', 'BM25 RAG', 'three.js'],
    note: 'A small model, so it can get things wrong.',
    videos: [['demo', 'Chatting with it']],
    shots: [['home', 'Home'], ['chat', 'Calculator and lookup'], ['story', 'Telling a story']]
  },
  {
    id: 'reametric', name: 'Reametric', tag: 'Pricing and plant planning for paper converters', year: 'Dec 2026', color: '#ffd23d',
    cats: ['web', 'mobile', 'tools'],
    live: 'https://reametric.vercel.app',
    repo: [],
    blurb: 'Turns a converter’s reel prices, packing, labour, loans and stock limits into a selling price, a break-even point, full accounts and a buying plan.',
    points: [
      'Move the price and watch a sheet of paper show how much of it is profit',
      'Profit and loss, balance sheet, cash and GST over twelve linked months',
      'Sixty-day stock simulation and a chart of what moves profit most',
      'Quotes, Excel download, offline web app and an Android app with no internet permission',
      'Calculation engine kept separate from the screens and covered by tests'
    ],
    stats: [['12', 'linked months'], ['60', 'days simulated'], ['0', 'servers needed']],
    stack: ['TypeScript', 'React', 'Vite', 'Capacitor', 'PWA', 'Vitest'],
    videos: [['demo', 'Walkthrough']],
    shots: [['overview', 'Overview'], ['pricing', 'Pricing'], ['costs', 'Cost sheet'], ['plant', 'Plant and stock'], ['statements', 'Statements'], ['risk', 'Risk'], ['light', 'Light mode']]
  },
  {
    id: 'interactup', name: 'You’re on', tag: 'A website that puts you on stage', year: 'Dec 2026', color: '#ff6a3d',
    cats: ['web'],
    live: 'https://anubrr21.github.io/interactup-youre-on/',
    repo: [['Source', 'https://github.com/anubrr21/interactup-youre-on']],
    blurb: 'A redesign concept for InteractUp, a community that helps people beat stage fear. The home page is a theatre with 6,000 people watching you and reacting to your voice.',
    points: [
      'Exactly 6,000 instanced people across the stalls and two balconies',
      'Take the mic: three speaking rounds, scoring, synthesised applause and a voice poster',
      'Nine rooms with a floor plan and an usher you can type or speak to',
      'Audio is measured in the browser and never uploaded by the site',
      'Works by keyboard, without a microphone, without WebGL and with reduced motion'
    ],
    stats: [['6,000', 'in the audience'], ['9', 'rooms'], ['3', 'mic rounds']],
    stack: ['three.js', 'Web Audio API', 'Vite', 'JavaScript'],
    note: 'Made for the InteractUp Nexus National Hackathon. Event posters and photos belong to InteractUp.',
    videos: [['demo', 'Walking through']],
    shots: [['stage', 'The stage'], ['season', 'This season'], ['courses', 'Courses'], ['floorplan', 'Floor plan'], ['closing', 'Closing']]
  },
  {
    id: 'vyanza', name: 'Vyanza', tag: 'Which food app is cheapest right now?', year: 'Nov 2026', color: '#ff8fa3',
    cats: ['mobile', 'ai'],
    repo: [['Source', 'https://github.com/anubrr21/Vyanza']],
    portrait: true,
    blurb: 'An Android app that learns from your own bills and estimates whether Swiggy, Zomato, Toing or Ownly will cost least for the order you are about to place.',
    points: [
      'Genetic algorithms evolve a similarity model and readable discount rules',
      'Older bills train it, newer bills judge it, so it has to earn its place',
      'Shows a price range and the odds of each app winning, counting your waiting time',
      'Runs entirely on the phone and asks for no permissions',
      'Independent project, not affiliated with any delivery app'
    ],
    stats: [['4', 'apps compared'], ['0', 'permissions'], ['100%', 'on-device']],
    stack: ['JavaScript', 'Genetic algorithms', 'Android', 'Offline first'],
    note: 'Shown with sample bills.',
    videos: [['demo', 'Comparing an order']],
    shots: [['verdict', 'The verdict', 'tall'], ['odds', 'Price odds', 'tall'], ['insights', 'Is the model earning it?', 'tall'], ['rules', 'What it evolved', 'tall'], ['decide', 'Start here', 'tall'], ['bills', 'Your bills', 'tall']]
  },
  {
    id: 'aarogya', name: 'Aarogya Sandesh', sub: 'आरोग्य संदेश', tag: 'Healthcare communication platform', year: 'Aug 2026 – now', color: '#6ee7a8',
    cats: ['web', 'mobile'],
    live: 'https://aarogyasandesh-olg9.vercel.app',
    repo: [['Source', 'https://github.com/anubrr21/aarogyasandesh']],
    blurb: 'One secure line between hospital staff, doctors, families and insurers, on the web and as an Android app.',
    points: [
      'Separate portals for staff, doctors, families and insurance',
      'Android app with native sign-in, push notifications and PDF sharing',
      'Document verification, charts, medicine timetable and family summary',
      'English and Hindi'
    ],
    stats: [['4', 'portals'], ['2', 'languages'], ['1', 'Android app']],
    stack: ['React', 'Node.js', 'Express', 'Tailwind CSS', 'Capacitor', 'Firebase'],
    videos: [['demo', 'Sign-in and roles']],
    shots: [['staff', 'Staff sign-in'], ['login', 'Welcome back'], ['intro', 'Opening'], ['mobile', 'On a phone', 'tall']],
    anchor: '.unit-aarogya .links'
  },
  {
    id: 'mannsaathi', name: 'MannSaathi', sub: 'मनSaathi', tag: 'Mental-health care, made for India', year: 'Oct 2026', color: '#ff5da2',
    cats: ['web', 'ai', 'mobile'],
    repo: [],
    blurb: 'Check-ins, self-help, an AI guide, verified therapists and a safety plan in one private app, in your own language.',
    points: [
      'Separate doors for clients and counsellors, with two-factor sign-in',
      'Saathi answers from the app’s own knowledge even when no AI service is reachable',
      'Encrypted chat and video sessions',
      'Thirteen Indian languages plus English'
    ],
    stats: [['14', 'languages'], ['132', 'end-to-end checks'], ['5', 'AI providers']],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'SQLite', 'WebAuthn', 'Capacitor'],
    note: 'Recorded on a throwaway local database with a test account.',
    videos: [['demo', 'A client’s evening'], ['landing', 'Landing page']],
    shots: [['home', 'How are you feeling?'], ['landing', 'Landing page'], ['checkin', 'Check in'], ['saathi', 'Saathi, the guide'], ['library', 'Wellness library'], ['therapists', 'Find a therapist'], ['safety', 'Safety plan']],
    anchor: '#dp-mannsaathi .links'
  },
  {
    id: 'facevision', name: 'FaceVision', tag: 'Real-time face analysis on a CPU', year: 'Oct 2026', color: '#9b7bff',
    cats: ['ai'],
    repo: [],
    blurb: 'Nine networks and signal-processing stages on every frame, streamed to a live dashboard without leaving the laptop.',
    points: [
      'Recognition, tracking and guided enrolment',
      'Anti-spoofing that can tell a photo from a face',
      '478-point mesh, head pose, emotion, attention and fatigue',
      'Contactless heart-rate estimate, not a medical measurement'
    ],
    stats: [['9', 'stages per frame'], ['478', 'landmarks'], ['100%', 'on-device']],
    stack: ['Python', 'FastAPI', 'WebSockets', 'MediaPipe', 'OpenCV', 'ONNX'],
    note: 'Fed a still photo of me instead of a camera, so it correctly flags a spoof.',
    videos: [['demo', 'Live monitor']],
    shots: [['monitor', 'Live monitor'], ['head', 'Head direction'], ['analytics', 'Analytics'], ['settings', 'Settings']],
    anchor: '#dp-facevision .links'
  },
  {
    id: 'anfis', name: 'ANFIS × SHAP', tag: 'Do fuzzy rules tell the truth?', year: 'Oct – Nov 2026', color: '#ffb454',
    cats: ['ai', 'research'],
    repo: [['Source', 'https://github.com/anubrr21/ANFIS_SHAP_auditability']],
    blurb: 'An audit of whether the explanation read from ANFIS rules matches what independent methods say drove each prediction, on three diabetes datasets.',
    points: [
      'ANFIS written from scratch in NumPy, in four variants',
      'Checked against SHAP and LIME, with a deletion test',
      'Wilcoxon and Friedman tests with Holm correction',
      'Dashboard that explains a real test patient live'
    ],
    stats: [['3', 'datasets'], ['4', 'ANFIS variants'], ['1.8–3.4×', 'above random on deletion']],
    stack: ['Python', 'NumPy', 'SHAP', 'LIME', 'LightGBM', 'Streamlit'],
    note: 'Team study with Ashtami Shree and K N Parimala. Research, not a medical tool.',
    videos: [['demo', 'Explaining a patient']],
    shots: [['explain', 'Explain a patient'], ['rules', 'Rules that fired']],
    anchor: '#dp-anfis .links'
  },
  {
    id: 'handsfree', name: 'Hands Free Computer', tag: 'Control a laptop without touching it', year: 'Oct 2026', color: '#c6ff3d',
    cats: ['ai', 'tools'],
    repo: [['Source', 'https://github.com/anubrr21/handsfreecomputerassistant']],
    blurb: 'A gesture mouse and voice assistant that runs on an ordinary webcam and microphone.',
    points: [
      'Move, click, drag, scroll and change volume with one hand',
      'Voice commands that chain in one sentence',
      'Per-finger classifiers you can train on your own hand'
    ],
    stats: [['1 min', 'to train'], ['0', 'GPUs'], ['8', 'hotkeys']],
    stack: ['Python', 'MediaPipe', 'OpenCV', 'scikit-learn', 'faster-whisper'],
    videos: [],
    shots: [['gestures', 'The gesture sheet the app draws']],
    anchor: '#dp-handsfree .links'
  },
  {
    id: 'hackmail', name: 'HackMail', tag: 'Never miss a hackathon mail', year: 'Oct 2026', color: '#ff9a6b',
    cats: ['ai', 'tools'],
    repo: [],
    blurb: 'A Chrome extension that summarises new mail and raises a high-priority alert on desktop and phone when it is about a hackathon.',
    points: [
      'Summary, deadline and next step pulled out of each mail',
      'Red alert, phone push and badge for hackathon mail',
      'Cloud mode keeps watching with the laptop off'
    ],
    stats: [['60 s', 'check interval'], ['2', 'modes'], ['2', 'phone channels']],
    stack: ['Chrome MV3', 'Gmail API', 'OAuth 2.0', 'Apps Script'],
    note: 'Shown with made-up sample mails.',
    videos: [],
    shots: [['popup', 'The popup', 'tall']],
    anchor: '#dp-hackmail .links'
  },
  {
    id: 'weatherroute', name: 'WeatherRoute', tag: 'Weather along every mile', year: 'Jun 2026', color: '#7cc8ff',
    cats: ['web', 'ai'],
    repo: [['Source', 'https://github.com/anubrr21/weatherRoute']],
    blurb: 'A travel assistant that reads the sky along your route and compares road, rail and air.',
    points: [
      'Weather checkpoints and alternative routes',
      'Air quality, five-day forecast and alerts',
      'WISE, a voice travel assistant'
    ],
    stats: [['3', 'travel modes'], ['5', 'day forecast'], ['1', 'voice assistant']],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Mapbox'],
    note: 'Front end recorded from a local run.',
    videos: [['demo', 'Home page']],
    shots: [['home', 'Home'], ['features', 'Features']],
    anchor: '.missions .mission:nth-of-type(1) .links'
  },
  {
    id: 'vidyaroute', name: 'VidyaRoute', tag: 'Career guidance for students', year: 'SIH 2025', color: '#ffc56b',
    cats: ['web'],
    repo: [['Prototype', 'https://github.com/anubrr21/vidyaroute25'], ['Full-stack', 'https://github.com/anubrr21/vidyaroute_fullstack']],
    blurb: 'Aptitude assessment, career paths, colleges, vocational routes and a timeline, built as a team for Smart India Hackathon 2025.',
    points: [
      'Fifteen-question aptitude assessment',
      'Career path explorer and college directory',
      'Vocational courses and milestone timeline'
    ],
    stats: [['15', 'questions'], ['SIH', '2025'], ['2', 'builds']],
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
    note: 'Recorded from the hackathon prototype.',
    videos: [['demo', 'Tour of the prototype']],
    shots: [['paths', 'Career paths'], ['colleges', 'College directory'], ['assessment', 'Assessment'], ['timeline', 'Timeline']],
    anchor: '.missions .mission:nth-of-type(3) .links'
  }
];
