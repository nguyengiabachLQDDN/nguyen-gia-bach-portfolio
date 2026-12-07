export type ProjectVariant = 'jwst' | 'astroverse' | 'robotics' | 'vibe';

export interface ProjectLink {
  label: string;
  href: string;
  cardRole?: 'primary' | 'secondary';
}

export interface ProjectDecision {
  title: string;
  description: string;
}

export interface MediaAsset {
  src?: string;
  alt: string;
  caption?: string;
  credit?: string;
  presentation?: 'standard' | 'press-profile';
  meta?: string;
  objectPosition?: string;
  objectFit?: 'cover' | 'contain';
  sourceHref?: string;
}

export interface ProjectFormula {
  problem: string;
  product: string;
  application: string;
  teamOutcome: string;
  personalOwnership: string;
}

export interface Project {
  number: string;
  slug: string;
  title: string;
  label: string;
  status: string;
  date: string;
  role: string;
  summary: string;
  featuredHighlights: [string, string, string];
  challenge: string;
  approach: string;
  contributions: string[];
  decisions: ProjectDecision[];
  outcomes: string[];
  lessons: string;
  stack: string[];
  links: ProjectLink[];
  variant: ProjectVariant;
  cover: MediaAsset;
  gallery: MediaAsset[];
  formula: ProjectFormula;
}

export interface ExperienceMediaAsset {
  src: string;
  alt: string;
  caption: string;
}

export interface EngineeringExperience {
  company: string;
  role: string;
  period: string;
  project: string;
  projectContext: string;
  summary: string;
  workflow: string[];
  exposure: string[];
  involvement: string[];
  keyResponsibilities: string[];
  skillsLearned: string[];
  concreteOutcomes: string[];
  media: ExperienceMediaAsset[];
}

export type RecognitionLevel = 'Global' | 'National' | 'Regional' | 'City' | 'University' | 'School';

export interface RecognitionItem {
  year: string;
  level: RecognitionLevel;
  badge: string;
  title: string;
  result: string;
  context: string;
  scope?: string;
  evidenceHref?: string;
  evidenceLabel?: string;
}

export interface CapabilityEvidence {
  label: string;
  href: string;
}

export interface CapabilityGroup {
  title: string;
  statement: string;
  skills: string[];
  evidence: CapabilityEvidence[];
}

export interface LeadershipActivity {
  year: string;
  category: 'leadership' | 'extracurricular';
  role: string;
  scope: string;
  organization: string;
  coreWork: string;
  metrics: string;
  result: string;
  href?: string;
  evidenceLabel?: string;
  featured?: boolean;
  images?: { src: string; alt: string; portrait?: boolean }[];
}

interface ProjectBase {
  number: string;
  slug: string;
  variant: ProjectVariant;
  linkTargets: Array<Omit<ProjectLink, 'label'>>;
  coverSrc?: string;
  gallerySrc: Array<string | undefined>;
}

interface ProjectCopy {
  title: string;
  label: string;
  status: string;
  date: string;
  role: string;
  summary: string;
  featuredHighlights: [string, string, string];
  challenge: string;
  approach: string;
  contributions: string[];
  decisions: ProjectDecision[];
  outcomes: string[];
  lessons: string;
  stack: string[];
  linkLabels: string[];
  cover: Omit<MediaAsset, 'src'>;
  gallery: Array<Omit<MediaAsset, 'src'>>;
  formula: ProjectFormula;
}

type ProjectCopyList = [ProjectCopy, ProjectCopy, ProjectCopy, ProjectCopy, ProjectCopy];

const projectBases: [ProjectBase, ProjectBase, ProjectBase, ProjectBase, ProjectBase] = [
  {
    number: '01',
    slug: 'jwst-deep-space-explorer',
    variant: 'jwst',
    linkTargets: [
      { href: 'https://finale-frontend-jwst-project.vercel.app', cardRole: 'primary' },
      { href: 'https://huggingface.co/spaces/gbachnguyen/jwst-backend-processor/tree/main', cardRole: 'secondary' },
      { href: 'https://github.com/nguyengiabachLQDDN/finale-frontend-jwst-project', cardRole: 'secondary' },
      { href: 'https://tapchidongnama.vn/hoc-sinh-chuyen-le-quy-don-da-nang-hoan-thanh-thu-thach-ung-dung-khong-gian-nasa-space-apps-challenge-2025/', cardRole: 'secondary' },
      { href: 'https://www.spaceappschallenge.org/2025/awards/' },
    ],
    coverSrc: '/images/projects/jwst/overview.webp',
    gallerySrc: [],
  },
  {
    number: '02',
    slug: 'astroverse',
    variant: 'astroverse',
    linkTargets: [{ href: 'https://astroverse-m8wl.vercel.app/', cardRole: 'primary' }],
    coverSrc: '/images/projects/astroverse/overview.webp',
    gallerySrc: [
      '/images/projects/astroverse/sky-map.webp',
      '/images/projects/astroverse/encyclopedia.webp',
      '/images/projects/astroverse/space-news.webp',
      '/images/projects/astroverse/exoplanet-lab.webp',
      '/images/projects/astroverse/learning-portfolio.webp',
    ],
  },
  {
    number: '03',
    slug: 'esight',
    variant: 'robotics',
    linkTargets: [{ href: 'https://www.facebook.com/esightproject', cardRole: 'primary' }],
    coverSrc: '/images/projects/esight/buzzer-alert-system.webp',
    gallerySrc: [
      '/images/projects/esight/prototype-to-product.webp',
      '/images/projects/esight/iteration-and-award.webp',
      '/images/projects/esight/signal-pipeline.webp',
      '/images/projects/esight/computer-vision.webp',
      '/images/projects/esight/arduino-controller.webp',
    ],
  },
  {
    number: '04',
    slug: 'fast-maze-runner',
    variant: 'robotics',
    linkTargets: [
      { href: '/images/achievements/fast-maze-runner/02-third-prize.webp', cardRole: 'primary' },
      { href: '/images/achievements/fast-maze-runner/01-team-award.webp', cardRole: 'secondary' },
    ],
    coverSrc: '/images/achievements/fast-maze-runner/05-robot-prototype.webp',
    gallerySrc: [
      '/images/achievements/fast-maze-runner/01-team-award.webp',
      '/images/achievements/fast-maze-runner/02-third-prize.webp',
      '/images/achievements/fast-maze-runner/03-maze-preparation.webp',
      '/images/achievements/fast-maze-runner/04-competition-maze.webp',
      '/images/achievements/fast-maze-runner/06-power-system.webp',
      '/images/achievements/fast-maze-runner/07-electronics-assembly.webp',
      '/images/achievements/fast-maze-runner/08-sensor-system.webp',
    ],
  },
  {
    number: '05',
    slug: 'vibe-coding-platform',
    variant: 'vibe',
    linkTargets: [
      { href: 'https://vibe-coding-platform-zeta-two-50.vercel.app/', cardRole: 'primary' },
      { href: 'https://github.com/nguyengiabachLQDDN/vibe-coding-platform', cardRole: 'secondary' },
    ],
    coverSrc: '/images/projects/vibe-coding-platform/product-overview.webp',
    gallerySrc: [
      '/images/projects/vibe-coding-platform/model-selector.webp',
      '/images/projects/vibe-coding-platform/sandbox-workspace.webp',
    ],
  },
];

const projectCopy: ProjectCopyList = [
  {
    title: 'JWST Space Explorer',
    label: 'NASA Space Apps 2025',
    status: 'Live',
    date: 'Oct 2025',
    role: 'Team Lead & Backend Developer',
    summary: 'A web app that pulls raw James Webb Space Telescope FITS exposures from NASA\'s MAST archive, converts them into Deep Zoom image tiles, and lets anyone pan through gigapixel regions in a normal browser.',
    featuredHighlights: [
      'Query public James Webb Space Telescope exposures directly from NASA MAST.',
      'Normalize FITS arrays with Astropy ZScale and export Deep Zoom pyramids via pyvips.',
      'Pan gigapixel fields in OpenSeadragon beside a contextual Gemini assistant.',
    ],
    challenge: 'NASA\'s "Embiggen Your Eyes!" challenge asked teams to make massive space-telescope imagery usable by the public. Raw JWST observations in the MAST archive are stored as multi-gigabyte FITS files that take fast connections, heavy local storage, and specialist desktop tools just to open.',
    approach: 'We split heavy file handling from browser rendering. The React frontend sends a target query to a Python FastAPI service (appfinal.py), which fetches public exposures from NASA MAST via Astroquery, reads the FITS arrays with Astropy, applies ZScale dynamic-range normalization, runs Laplacian-of-Gaussian blob detection (skimage.feature.blob_log) for bright-feature scanning, and converts the result into a Deep Zoom tile pyramid using pyvips. OpenSeadragon streams only the visible tiles, beside a Gemini assistant that explains selected regions.',
    contributions: [
      'Led Group 82 across the 48-hour hackathon sprint, keeping scope focused on a working end-to-end demo.',
      'Built the FastAPI backend integrating Astroquery, Astropy FITS loading, ZScale normalization, and cache cleanup endpoints.',
      'Implemented pyvips Deep Zoom tiling (dzsave) so browsers pan gigapixel images smoothly without downloading raw files.',
      'Integrated OpenSeadragon viewing controls and a Gemini API layer for contextual explanations.',
    ],
    decisions: [
      { title: 'Tile on the server', description: 'Sending only the zoom-level JPEG tiles visible on screen keeps memory low in an ordinary browser while preserving full FITS resolution.' },
      { title: 'Separate compute from UI', description: 'Hosting the Python scientific stack in FastAPI kept the React viewer light and let frontend and backend work move in parallel during the 48-hour window.' },
      { title: 'Keep AI beside the image', description: 'Gemini answers questions about coordinates and regions next to the normalized data, leaving the original astronomy pixels untouched.' },
    ],
    outcomes: [
      'Selected as a 2025 NASA Space Apps Global Nominee (top 10% worldwide from 11,500+ submissions).',
      'Shipped a live web interface connected to a Hugging Face Spaces backend within 48 hours.',
      'Profiled by Southeast Asia Magazine in November 2025.',
    ],
    lessons: 'Real astronomical data is messy: file sizes, missing headers, and noisy pixel ranges broke our first scripts immediately. Pre-tiling on the server and normalizing with ZScale solved far more user-experience problems than adding extra frontend features.',
    stack: ['React', 'TypeScript', 'Python', 'FastAPI', 'NASA MAST', 'Astroquery', 'Astropy', 'scikit-image', 'pyvips', 'OpenSeadragon', 'Gemini'],
    linkLabels: ['Open live app', 'Backend', 'Source', 'Press feature', 'Official list'],
    cover: {
      alt: 'JWST Space Explorer landing page with a deep-space background and astronomical target search.',
      caption: 'Search a target before fetching and tiling public JWST observations from NASA MAST.',
      objectPosition: 'center 48%',
    },
    gallery: [],
    formula: {
      problem: 'Raw JWST FITS files in NASA MAST are multi-gigabyte scientific archives that cannot be opened directly in standard web browsers.',
      product: 'React and FastAPI app using Astroquery, Astropy ZScale normalization, scikit-image blob detection, pyvips Deep Zoom tiling, OpenSeadragon, and Gemini.',
      application: 'Lets anyone stream and inspect full-resolution JWST regions in a browser with guided explanations.',
      teamOutcome: 'Named a 2025 NASA Space Apps Global Nominee (top 10% out of 11,500+ submissions) after a 48-hour sprint. Featured in Southeast Asia Magazine in November 2025.',
      personalOwnership: 'Team Lead & Backend Developer (Group 82). I built the FastAPI ingestion pipeline using Astroquery, Astropy (ZScale normalization), scikit-image blob detection, and pyvips tile export, then wired the Gemini assistant.',
    },
  },
  {
    title: 'AstroVerse',
    label: 'Astronomy study app',
    status: 'Live',
    date: '2026',
    role: 'Solo developer',
    summary: 'A browser-based astronomy study tool that puts an interactive sky map, NASA near-Earth object feeds, a habitable-exoplanet lab, spaced-repetition flashcards, and a local science journal in one app.',
    featuredHighlights: [
      'Interactive sky map with time controls, guided journeys, and seven cultural constellation views.',
      'Live space news, SpaceX launch schedule, and NASA near-Earth object feeds with explicit source labels.',
      'Habitable-exoplanet parameter lab paired with spaced-repetition review and local device journaling.',
    ],
    challenge: 'Students learning astronomy usually jump between passive articles, complicated planetarium software, and unrelated quiz apps. I wanted one lightweight web app where observing the sky, checking live NASA data, running simple simulations, and taking study notes live in the same workspace.',
    approach: 'I built AstroVerse with React, TypeScript, and Vite as a client-side app organized around five tools: an interactive sky map with time controls and seven cultural sky views, a searchable encyclopedia, a live news and SpaceX launch/NASA NEO feed with explicit source labels, an exoplanet habitability lab, and a local-first journal with spaced-repetition flashcards.',
    contributions: [
      'Built the full React and TypeScript frontend and deployed the live site on Vercel.',
      'Implemented the interactive sky map, time scrubber, guided journeys, and cultural constellation views.',
      'Connected live space news, launch schedules, and NASA near-Earth object APIs with visible source attribution.',
      'Created the habitable-exoplanet parameter lab and local browser persistence for flashcards and notes.',
    ],
    decisions: [
      { title: 'Link five study tools together', description: 'Users move directly from spotting an object on the sky map to reading its entry, testing a hypothesis, or saving a note.' },
      { title: 'Local storage by default', description: 'Keeping journals and review progress on the user\'s device lets anyone start immediately without creating an account or requiring a database.' },
      { title: 'Show every data source', description: 'Each live feed labels its upstream provider so students know where numbers come from.' },
    ],
    outcomes: [
      'Deployed a working five-module astronomy study app publicly on Vercel.',
      'Combined public scientific feeds with interactive labs and zero-login local journaling.',
    ],
    lessons: 'Most features went unused when they sat behind isolated tabs. Connecting one view\'s output directly to the next tool made the app feel cohesive and cut down on clutter.',
    stack: ['React', 'TypeScript', 'Vite', 'NASA APIs', 'Local storage', 'Vercel'],
    linkLabels: ['Open live site'],
    cover: {
      alt: 'AstroVerse homepage introducing the astronomy study workspace with an illustrated planet and night-sky view.',
      caption: 'Overview: five connected astronomy study tools running locally in the browser.',
      objectPosition: 'center 48%',
    },
    gallery: [
      {
        alt: 'AstroVerse interactive sky map showing constellations, observation controls, cultural views, and guided journeys.',
        caption: 'Interactive Sky Map: time controls, cultural sky views, narrated journeys, and observation tools.',
        objectPosition: 'center 51%',
      },
      {
        alt: 'AstroVerse astronomy encyclopedia with search, object filters, and celestial-body reference cards.',
        caption: 'Astronomy Encyclopedia: searchable reference entries for celestial objects.',
        objectPosition: 'center 44%',
      },
      {
        alt: 'AstroVerse news and observatory feeds showing source status, space news search, and a SpaceX launch schedule.',
        caption: 'Space News & Data: source-labeled space news, launch schedules, and NASA near-Earth object feeds.',
        objectPosition: 'center 42%',
      },
      {
        alt: 'AstroVerse habitable exoplanet laboratory with parameter controls and a live physical calculation model.',
        caption: 'Exoplanet Laboratory: test habitability parameters with an interactive physical model.',
        objectPosition: 'center 47%',
      },
      {
        alt: 'AstroVerse study portfolio showing observation logs, methodology notes, and a local science journal.',
        caption: 'Learning Portfolio: local-first evidence notes, spaced repetition, and study logs.',
        objectPosition: 'center 45%',
      },
    ],
    formula: {
      problem: 'Students learning astronomy often switch between disconnected articles, planetarium apps, and flashcard tools.',
      product: 'Five-module React and TypeScript study tool combining sky mapping, NASA NEO feeds, an exoplanet lab, and local journaling.',
      application: 'Public client-side web app on Vercel requiring zero account setup.',
      teamOutcome: 'Deployed live on Vercel with interactive planetary models and source-labeled upstream feeds.',
      personalOwnership: 'Solo developer. Wrote the React and TypeScript codebase, integrated live space APIs with source labels, built the exoplanet model, and stored user notes locally so no account is required.',
    },
  },
  {
    title: 'eSight Smart Cane',
    label: 'Flagship hardware',
    status: 'Prototype',
    date: 'Jul - Nov 2025',
    role: 'Founder & Hardware Lead',
    summary: 'A low-cost smart cane prototype that helps visually impaired users detect low and overhead obstacles without expensive commercial cameras. Built on a dual-ESP32 architecture with paired ultrasonic sensors, quantized MobileNetV2 vision, and PWM haptic vibration.',
    featuredHighlights: [
      'AI-Thinker ESP32-CAM (~$10) streams QVGA JPEG frames over 921,600-baud UART to an ESP32-S3 UNO.',
      'Dual HC-SR04 sensors check low (< 40 cm) and overhead (< 70 cm) obstacles with a 50 ms stagger delay.',
      'Quantized 8-bit Edge Impulse MobileNetV2 classification paired with inverse-distance PWM vibration.',
    ],
    challenge: 'A standard white cane only checks the ground directly ahead of the user. It misses low branches, protruding signs, and sudden drops. Commercial smart canes like WeWALK or UltraCane help close that gap, but they cost hundreds of dollars, putting them out of reach for most visually impaired users in Vietnam.',
    approach: 'Initially we looked at a $50 integrated AI camera module to save development time, but the part alone broke our price target. We dropped it and split the work across two cheap boards: an AI-Thinker ESP32-CAM (~$10, OV2640 + 8 MB PSRAM) captures JPEG frames and streams them over 921,600-baud UART (0xDEAD/0xBEEF markers) to an ESP32-S3 UNO running a quantized 8-bit MobileNetV2 model trained in Edge Impulse. Dual HC-SR04 sensors track obstacle distance, driving an ERM coin vibration motor via PWM.',
    contributions: [
      'Scoped the budget and drove the switch from a $50 camera module to a $10 ESP32-CAM plus ESP32-S3 dual-board layout.',
      'Wrote the UART master/slave image-transfer protocol in Arduino C++ (921,600 baud, frame markers, 4-byte length header).',
      'Wired the dual HC-SR04 sensors (40 cm low, 70 cm overhead) with a 30 ms pulse timeout and 50 ms polling stagger to eliminate echo cross-talk.',
      'Trained and quantized an 8-bit Edge Impulse MobileNetV2 object-detection pipeline for the ESP32-S3 Xtensa LX7.',
      'Built PWM haptic driver logic powered by a 3.7V Li-ion/Li-Po battery regulated through a 5V boost converter, and defended the prototype at the school STEM fair.',
    ],
    decisions: [
      { title: 'Split capture and inference', description: 'The ESP32-CAM\'s LX6 core handles OV2640 JPEG capture in 8 MB PSRAM, freeing the ESP32-S3\'s LX7 SIMD extensions to run MobileNetV2 and sensor polling without running out of SRAM.' },
      { title: 'Use PWM haptic vibration', description: 'An ERM coin vibration motor on the handle scales pulse duty cycle inversely with distance, delivering discreet danger-level feedback that street noise cannot drown out.' },
      { title: 'Stagger ultrasonic pings by 50 ms', description: 'Firing both HC-SR04 sensors together caused bouncing echoes to skew readings. Adding a 50 ms delay inside a 200 ms loop cleared cross-talk while triggering only below 40 cm (low) and 70 cm (overhead).' },
    ],
    outcomes: [
      'Won Third Prize at the November 2025 Le Quy Don High School Science & Engineering Fair (KT18 Embedded Systems).',
      'Verified continuous end-to-end JPEG UART streaming, MobileNetV2 inference, HC-SR04 sensing, and PWM haptic alerts without unexpected reboots.',
      'Documented build progress and design notes publicly on the eSight Facebook page.',
    ],
    lessons: 'Every component choice changes the firmware. Dropping the $50 camera forced me to deal with raw UART framing, memory buffers, and linker errors with ESP-NN vector libraries in Arduino IDE. Testing in a real hallway also showed how bouncing echoes break clean textbook assumptions about ultrasonic sensors.',
    stack: ['C++', 'ESP32-S3 UNO', 'ESP32-CAM', 'HC-SR04', 'UART', 'Edge Impulse', 'MobileNetV2', 'PWM Haptics'],
    linkLabels: ['Project log (Facebook)'],
    cover: {
      alt: 'eSight smart cane diagram showing obstacle distance zones and handle feedback levels.',
      caption: 'Distance thresholds trigger stronger handle feedback as obstacles move closer.',
      credit: 'eSight Project / Facebook',
      objectPosition: 'center 50%',
      objectFit: 'cover',
    },
    gallery: [
      {
        alt: 'eSight project journey showing the smart cane demonstration and hands-on electronics prototyping.',
        caption: 'Early experiments through to the dual-ESP32 prototype presented at the school science fair.',
        credit: 'eSight Project / Facebook',
        objectFit: 'contain',
      },
      {
        alt: 'eSight development poster showing circuit prototyping and the Third Prize recognition.',
        caption: 'Hardware wiring iterations and Third Prize award at the Nov 2025 school science fair.',
        credit: 'eSight Project / Facebook',
        objectFit: 'contain',
      },
      {
        alt: 'eSight architecture diagram mapping sensor measurements through embedded inference to handle feedback.',
        caption: 'Dual HC-SR04 distances and camera frames fuse on the ESP32-S3 before triggering alerts.',
        credit: 'eSight Project / Facebook',
        objectFit: 'contain',
      },
      {
        alt: 'eSight diagram illustrating paired vision and ultrasonic obstacle sensing.',
        caption: 'Combining camera capture with ultrasonic ranging covers low and overhead blind spots.',
        credit: 'eSight Project / Facebook',
        objectFit: 'contain',
      },
      {
        alt: 'eSight controller wiring diagram connecting sensor inputs to output feedback.',
        caption: 'Central microcontroller firmware coordinates UART image reads, staggered pings, and PWM output.',
        credit: 'eSight Project / Facebook',
        objectFit: 'contain',
      },
    ],
    formula: {
      problem: 'Standard white canes only sweep at ground level and miss overhead hazards like branches or low signs. Commercial smart canes cost hundreds of dollars, out of reach for most visually impaired users in Vietnam.',
      product: 'Replaced a $50 all-in-one AI camera module with a $10 AI-Thinker ESP32-CAM streaming QVGA JPEG frames over 921,600-baud UART to an ESP32-S3 UNO running an 8-bit Edge Impulse MobileNetV2 model, powered by a 3.7V Li-ion battery with a 5V boost converter.',
      application: 'Awarded Third Prize at the Nov 2025 Le Quy Don Science & Engineering Fair (KT18 Embedded Systems). Verified on breadboard; next steps are moving to a soldered PCB, 3D-printed ABS housing, and user field trials.',
      teamOutcome: 'Verified dual-ESP32 UART streaming, staggered HC-SR04 ranging, MobileNetV2 inference, and PWM haptic alerts; earned Third Prize (KT18 Embedded Systems, Nov 2025).',
      personalOwnership: 'Founder & Hardware Lead. I scoped the hardware budget, wired the dual HC-SR04 sensors (40 cm low, 70 cm overhead) with a 50 ms stagger delay, wrote the UART transfer firmware, and implemented distance-scaled PWM vibration feedback.',
    },
  },
  {
    title: 'FAST Maze Runner',
    label: 'Autonomous robotics',
    status: 'Completed',
    date: 'Apr 2025',
    role: 'Robotics Team Lead',
    summary: 'A two-wheel autonomous robot built to navigate an unmapped physical maze using three ultrasonic sensors, C++ wall-following firmware, and an isolated power rail to survive hard braking.',
    featuredHighlights: [
      'Three ultrasonic sensors (front, left, right) track corridor clearances and wall junctions continuously.',
      'Separated motor and logic power with a regulated rail, filtering capacitors, and flyback diodes.',
      'Deterministic C++ state machine for wall-following, junction priority, and 180-degree turns.',
    ],
    challenge: 'In April 2025, I signed up for DUT\'s FAST Robotics Maze Solver Challenge having never written C++ or wired a circuit board. Our robot had to map and navigate an unmapped physical labyrinth autonomously without hitting walls or exceeding power limits.',
    approach: 'Our three-member team built a two-wheel differential-drive chassis driven by geared DC motors, an L298N driver, an Arduino controller, and three ultrasonic sensors (front, left, and right). The C++ firmware samples clearances continuously and walks through a finite state machine for wall-following, junction priority, and 180-degree dead-end turns.',
    contributions: [
      'Led Team The Physicians through assembly, debugging, and timed competition runs.',
      'Learned embedded C++ and electronics wiring from documentation and trial runs to write the navigation state machine.',
      'Traced and resolved mid-run microcontroller resets caused by motor back-EMF during hard braking.',
      'Tuned wall-clearance thresholds and deceleration profiles beside the official modular course.',
    ],
    decisions: [
      { title: 'Isolate motor and logic power', description: 'Hard braking caused DC motor back-EMF spikes that reset the controller mid-turn. Adding a regulated logic rail, filtering capacitors, and flyback diodes stopped the brownouts.' },
      { title: 'Angle the side sensors', description: 'Three ultrasonic vectors (front, left, right) gave enough clearance margin to detect corridor junctions before committing to a turn.' },
      { title: 'Slow down before braking', description: 'Ramping down PWM speed inside narrow corridors cut both mechanical overshoot and current spikes.' },
    ],
    outcomes: [
      'Placed Third overall out of more than 20 high school teams across Da Nang.',
      'Completed official timed tournament runs without a single wall collision.',
    ],
    lessons: 'When the controller kept resetting mid-turn, I assumed my code was broken and rewrote the control loop over and over. Nothing changed until I checked the wiring and found motor back-EMF spiking the supply rail. Checking the hardware first would have saved us hours.',
    stack: ['Arduino', 'C++', 'HC-SR04', 'L298N', 'DC Motors', 'Power Regulation'],
    linkLabels: ['View certificate', 'Team photo'],
    cover: {
      alt: 'FAST Maze Runner autonomous robot prototype with ultrasonic sensors and electronics assembly.',
      caption: 'Completed two-wheel robot chassis prior to official timed maze trials.',
      objectPosition: 'center 50%',
      objectFit: 'cover',
    },
    gallery: [
      { alt: 'Team The Physicians receiving Third Prize at FAST Maze Runner 2025.', caption: 'Award ceremony: Third Prize recognition for Team The Physicians.', objectFit: 'cover', objectPosition: 'center 47%' },
      { alt: 'Third Prize certificate presented by FAST, Danang University of Technology.', caption: 'Third Prize certificate of achievement.', objectFit: 'contain', objectPosition: 'center' },
      { alt: 'Calibrating the robot prototype beside the competition maze course.', caption: 'Testing sensor thresholds beside the official modular maze.', objectFit: 'cover', objectPosition: 'center' },
      { alt: 'The modular competition maze layout with intersections and turns.', caption: 'Official competition maze course.', objectFit: 'cover', objectPosition: 'center' },
      { alt: 'Close-up of battery pack, motor drivers, and chassis wiring.', caption: 'Drivetrain, power regulation, and chassis mechanics.', objectFit: 'cover', objectPosition: 'center' },
      { alt: 'Top-down view of electronics layout and controller wiring.', caption: 'Controller wiring and board integration.', objectFit: 'cover', objectPosition: 'center' },
      { alt: 'Front-facing view of the ultrasonic sensor array.', caption: 'Front and angled ultrasonic sensor mounts.', objectFit: 'cover', objectPosition: 'center' },
    ],
    formula: {
      problem: 'Autonomous corridor navigation in unmapped physical mazes where hard motor braking can cause controller brownout resets.',
      product: 'Two-wheel differential-drive Arduino robot with three HC-SR04 ultrasonic sensors, isolated power regulation, and C++ state-machine firmware.',
      application: 'Competed at Danang University of Technology (FAST) and finished official timed maze runs cleanly.',
      teamOutcome: 'Placed Third overall out of more than 20 high school teams across Da Nang.',
      personalOwnership: 'Team Lead (The Physicians, 3 members). Learned C++ and wiring from scratch, wrote the junction-handling state machine, and fixed mid-run microcontroller resets caused by motor back-EMF.',
    },
  },
  {
    title: 'Vibe Coding Platform',
    label: 'AI coding workspace',
    status: 'Prototype',
    date: '2026',
    role: 'Developer (OSS adaptation)',
    summary: 'An adapted open-source coding workspace connecting Vercel AI Gateway (Claude, GPT, and Grok) with Vercel Sandbox for isolated multi-file code execution, live previews, and terminal logs.',
    featuredHighlights: [
      'Multi-model prompt routing for Claude, GPT, and Grok via Vercel AI Gateway.',
      'Isolated execution in Vercel Sandbox keeps generated code separated from the host portfolio.',
      'Side-by-side chat, file browser, preview pane, and live command logs.',
    ],
    challenge: 'Generating source code from a prompt is only half the problem. Letting a user safely run and inspect multi-file AI output in a browser requires isolated execution, live previews, file browsing, and visible command logs.',
    approach: 'I adapted an open-source Next.js coding workspace around Vercel AI Gateway (supporting Claude, GPT, and Grok selection) and Vercel Sandbox for isolated code execution. The layout keeps prompt chat, live preview, remote sandbox files, and terminal logs visible side by side.',
    contributions: [
      'Adapted and configured the open-source codebase as a public portfolio prototype.',
      'Wired the multi-model selector interface through Vercel AI Gateway.',
      'Documented the required service credentials and labeled the public instance clearly as a prototype.',
    ],
    decisions: [
      { title: 'Sandbox untrusted execution', description: 'Generated commands run inside Vercel Sandbox containers, isolated from the host portfolio and browser.' },
      { title: 'Expose logs beside the preview', description: 'Showing file trees and command output next to the rendered page makes generation errors transparent to debug.' },
      { title: 'Label credential limits openly', description: 'Public deployments do not expose paid API keys, so the site stays explicitly marked as an architectural prototype.' },
    ],
    outcomes: [
      'Deployed a public prototype on Vercel with clean source code on GitHub.',
      'Documented the configuration required to attach live model keys and run sandboxed builds.',
    ],
    lessons: 'Orchestrating model state, container logs, file diffs, and preview errors takes far more work than calling a completion endpoint. Separating a UI prototype from a key-backed production service also kept hosting safe and honest.',
    stack: ['Next.js', 'Vercel Sandbox', 'TypeScript', 'AI SDK v6', 'Vercel AI Gateway', 'Tailwind CSS', 'shadcn/ui'],
    linkLabels: ['Open prototype', 'Source'],
    cover: {
      alt: 'Vibe Coding Platform product overview showing Next.js, Vercel AI Gateway, and Sandbox workflow.',
      caption: 'Product overview: AI coding workspace built on Vercel AI Gateway, Sandbox, and Next.js.',
      objectFit: 'cover',
      objectPosition: 'center 50%',
    },
    gallery: [
      {
        alt: 'Vibe Coding Platform chat workspace with an open selector listing Claude, GPT, and Grok models.',
        caption: 'Model selection: Claude, GPT, and Grok selectable from one workspace.',
        objectFit: 'cover',
        objectPosition: 'center 50%',
      },
      {
        alt: 'Vibe Coding Platform panels showing live preview, sandbox filesystem, and command output logs.',
        caption: 'Sandbox workspace: live preview, remote files, and terminal logs rendered side by side.',
        objectFit: 'cover',
        objectPosition: 'center 50%',
      },
    ],
    formula: {
      problem: 'Running and inspecting multi-file AI code output safely in a browser requires isolated execution and visible build logs.',
      product: 'Next.js workspace pairing Vercel AI Gateway model switching with Vercel Sandbox containers.',
      application: 'Public prototype on Vercel documenting the required API and sandbox setup.',
      teamOutcome: 'Deployed public prototype on Vercel showing multi-model selection and sandboxed preview panels.',
      personalOwnership: 'Developer: adapted open-source codebase, configured deployment setup, and documented credential boundaries.',
    },
  },
];

const engineeringExperience: EngineeringExperience = {
  company: 'D&D Technology Investment and Development JSC',
  role: 'Technical Consulting Department Intern',
  period: '15 Feb - 20 Aug 2026',
  project: 'ENSURE Da Nang',
  projectContext: 'Green and Smart Urban Resilience Center, Da Nang People\'s Committee & KOICA',
  summary: 'A six-month internship with the construction supervision consultant for ENSURE Da Nang. Watching how design drawings mapped onto real cables and cameras made classroom physics and circuits click in a way textbooks had not.',
  workflow: ['Site survey', 'Camera & hardware install', 'Software & IOC linking', 'Commissioning & acceptance'],
  exposure: [
    'Monitoring camera installations connected to the Da Nang Intelligent Operations Center (IOC) and field sites.',
    'Tracking site work across flood-monitoring, wildfire-monitoring (including Hai Van Pass), and urban-disaster cameras.',
    'Reviewing alignment between supervision engineers, contractor crews, design drawings, and on-site modifications.',
  ],
  involvement: [
    'Observed and helped document camera hardware installations and site checks with the supervision team.',
    'Entered and cross-checked contractor progress data against project schedules.',
    'Joined site walks matching real mounting setups and cable routes to approved diagrams.',
  ],
  keyResponsibilities: [
    'Observed and helped document installations of flood-monitoring, wildfire-monitoring (including Hai Van Pass), and urban-disaster cameras across field sites and the Da Nang Intelligent Operations Center (IOC).',
    'Entered and cross-checked installation progress records for the Korean consulting contractor against the project schedule to support the chief supervision consultant.',
    'Matched contractor field wiring and mounting setups against design drawings and connection diagrams, logging agreed on-site modifications.',
  ],
  skillsLearned: [
    'Reading construction & wiring diagrams',
    'Field installation & progress logging',
    'IOC camera & data-flow basics',
    'Commissioning & acceptance checklists',
  ],
  concreteOutcomes: [
    'Completed the full six-month term (Feb 15 to Aug 20, 2026) with a signed completion confirmation from the chief supervision consultant and company director.',
    'Learned the full supervision cycle from site commencement through software setup, partial commissioning, and final acceptance criteria.',
    'Worked directly with public-sector engineering records on a joint Da Nang People\'s Committee and KOICA infrastructure project.',
  ],
  media: [
    {
      src: '/images/experience/ensure-internship-01.webp',
      alt: 'Field site inspection before camera mounting and cable routing in Da Nang.',
      caption: 'Site survey before camera mounting and cable routing.',
    },
    {
      src: '/images/experience/ensure-internship-02.webp',
      alt: 'Comparing installed site hardware layout against approved project drawings.',
      caption: 'Comparing on-site hardware layout against project drawings.',
    },
    {
      src: '/images/experience/ensure-internship-03.webp',
      alt: 'Inspecting outdoor monitoring camera hardware prior to installation.',
      caption: 'Inspecting outdoor monitoring hardware prior to installation.',
    },
    {
      src: '/images/experience/ensure-internship-04.webp',
      alt: 'Nguyen Gia Bach documenting field installation progress on ENSURE Da Nang.',
      caption: 'Field documentation alongside the supervision team.',
    },
    {
      src: '/images/experience/ensure-internship-05.webp',
      alt: 'Checking signal and power cable routing on site.',
      caption: 'Checking signal and power cable routing on site.',
    },
    {
      src: '/images/experience/ensure-internship-06.webp',
      alt: 'Recording installation status into ENSURE Da Nang tracking logs.',
      caption: 'Recording installation status into project tracking logs.',
    },
  ],
};

const recognitionItems: RecognitionItem[] = [
  {
    year: 'Oct 2025',
    level: 'Global',
    badge: 'Global',
    title: 'NASA Space Apps Challenge 2025',
    context: 'JWST Space Explorer, Team Lead & Backend Developer',
    scope: 'Top 10% worldwide out of 11,500+ submissions',
    result: 'Global Nominee',
    evidenceHref: 'https://www.spaceappschallenge.org/2025/awards/',
    evidenceLabel: 'View official list',
  },
  {
    year: 'Jun 2026',
    level: 'National',
    badge: 'National',
    title: 'RMIT Tech Camp 2026 Grand Finals',
    context: 'Team LQD Da Nang, Team Lead (4 members), RMIT University Vietnam',
    scope: '100+ teams, 1,000+ participants, cybersecurity track',
    result: 'Second Place',
    evidenceHref: '/images/achievements/rmit-tech-camp/06-second-place-certificate.webp',
    evidenceLabel: 'View certificate',
  },
  {
    year: 'Nov 2026',
    level: 'Regional',
    badge: 'Regional',
    title: 'GDG DevFest Mien Trung 2026 Mini Hackathon',
    context: 'DryRoute (Flood-Safe Routing), Architecture & Backend, GDG Mien Trung',
    scope: 'Top 30 finalists out of 109 registered teams in Central Vietnam',
    result: 'Top 30 Finalist',
    evidenceHref: 'https://lnkd.in/p/gfVBZ6Jn',
    evidenceLabel: 'View recap & demo',
  },
  {
    year: 'Mar 2024',
    level: 'City',
    badge: 'City',
    title: 'Da Nang City Excellent Student Competition',
    context: 'Grade 9 Physics, Da Nang Dept. of Education & Training',
    scope: 'City-wide secondary school physics olympiad',
    result: 'Second Prize',
    evidenceHref: '/images/achievements/da-nang-city-physics-second-prize.webp',
    evidenceLabel: 'View certificate',
  },
  {
    year: 'Apr 2025',
    level: 'University',
    badge: 'University',
    title: 'FAST Robotics Maze Solver Challenge',
    context: 'Team The Physicians, Robotics Team Lead, DUT',
    scope: '20+ high school teams across Da Nang',
    result: 'Third Prize',
    evidenceHref: '/images/achievements/fast-maze-runner/02-third-prize.webp',
    evidenceLabel: 'View certificate',
  },
  {
    year: 'Nov 2025',
    level: 'School',
    badge: 'School',
    title: 'School Science & Engineering Fair',
    context: 'eSight Smart Cane (KT18 Embedded Systems), Le Quy Don HS',
    scope: 'Annual school research competition',
    result: 'Third Prize',
    evidenceHref: '/images/achievements/science-engineering-third-prize.webp',
    evidenceLabel: 'View certificate',
  },
];

const additionalRecognitionItems: RecognitionItem[] = [
  {
    year: '2025-2026',
    level: 'School',
    badge: 'School',
    title: 'School Physics Olympiad',
    context: 'Grade 10 Physics, Le Quy Don High School for the Gifted',
    scope: 'Internal gifted-school selection contest',
    result: 'Honorable Mention',
    evidenceHref: '/images/achievements/school-physics-honorable-mention.webp',
    evidenceLabel: 'View certificate',
  },
  {
    year: '2025-2026',
    level: 'School',
    badge: 'School',
    title: 'Excellent Student Award',
    context: 'Class 11A4, Le Quy Don High School for the Gifted',
    scope: 'Overall GPA 9.5/10.0',
    result: 'Excellent Student',
    evidenceHref: '/images/achievements/excellent-student-2025-2026.webp',
    evidenceLabel: 'View certificate',
  },
];

const capabilityGroups: CapabilityGroup[] = [
  {
    title: 'Web & backend software',
    statement: 'Build web interfaces, Python APIs, and data-processing backends deployed online.',
    skills: ['Python', 'FastAPI', 'TypeScript', 'React', 'Next.js', 'Vite', 'SQL'],
    evidence: [
      { label: 'JWST Space Explorer', href: '/projects/jwst-deep-space-explorer' },
      { label: 'AstroVerse', href: '/projects/astroverse' },
      { label: 'FireTrace', href: '/#leadership' },
      { label: 'DryRoute', href: '/#honors' },
    ],
  },
  {
    title: 'Embedded systems & sensing',
    statement: 'Wire microcontrollers, read noisy sensor signals, and debug power and timing issues on real hardware.',
    skills: ['C++', 'ESP32-S3', 'ESP32-CAM', 'Arduino', 'HC-SR04', 'UART', 'Edge Impulse'],
    evidence: [
      { label: 'eSight Smart Cane', href: '/projects/esight' },
      { label: 'FAST Maze Runner', href: '/projects/fast-maze-runner' },
    ],
  },
  {
    title: 'Scientific data & imagery',
    statement: 'Turn raw public observation archives into fast, browser-accessible visual tools.',
    skills: ['NASA MAST', 'Astroquery', 'Astropy', 'FITS', 'pyvips', 'OpenSeadragon', 'NASA FIRMS'],
    evidence: [
      { label: 'JWST Space Explorer', href: '/projects/jwst-deep-space-explorer' },
      { label: 'FireTrace', href: '/#leadership' },
    ],
  },
  {
    title: 'Field & engineering documentation',
    statement: 'Read technical drawings, track installation progress, and write structured test logs.',
    skills: ['Blueprint review', 'Progress logs', 'Acceptance checklists', 'Git / GitHub'],
    evidence: [{ label: 'D&D Internship', href: '/#experience' }],
  },
];

const leadershipActivities: LeadershipActivity[] = [
  {
    year: 'Nov 2026',
    category: 'leadership',
    role: 'Team Lead & Lead Developer',
    organization: 'NASA Space Apps Challenge 2026',
    scope: '4-member team (Light of Numbers), 48-hour sprint',
    coreWork: 'Led the build of FireTrace, an open-source FastAPI and web tool that merges MODIS (1 km) and VIIRS (375 m) satellite fire records into one calendar. Profiled the backend across 16,258 NASA FIRMS records from Vietnam\'s Central Highlands (2001-2024) and shipped the release to Vercel.',
    metrics: 'Earned the Galactic Problem Solver certificate. Cut live analysis time from ~35s to ~2-3s with identical outputs.',
    result: 'Galactic Problem Solver, NASA Space Apps 2026',
    href: '/images/achievements/nasa-space-apps-2026-certificate.webp',
    evidenceLabel: 'View certificate',
  },
  {
    year: 'Jun 2026',
    category: 'leadership',
    role: 'Team Lead',
    organization: 'RMIT Tech Camp Grand Finals',
    scope: '4-member team (Team LQD Da Nang), national cybersecurity finals',
    coreWork: 'Led our four-person team\'s digital forensics investigation, analyzing raw logs, breaking weak AES-256-CBC password schemes to recover evidence, and presenting our reconstruction to industry judges at RMIT Saigon South.',
    metrics: 'Second Place nationally out of 100+ teams (1,000+ participants).',
    result: 'Second Place, National Grand Finals',
    href: '/images/achievements/rmit-tech-camp/01-award-team.webp',
    evidenceLabel: 'Team photo',
  },
  {
    year: 'Oct 2025',
    category: 'leadership',
    role: 'Team Lead & Backend Developer',
    organization: 'NASA Space Apps Challenge 2025',
    scope: 'Group 82, 48-hour sprint team',
    coreWork: 'Defined project scope, split frontend and data-processing tasks across the team, and wrote the Python FastAPI pipeline that turns raw NASA FITS observations into browser-ready image tiles.',
    metrics: 'Global Nominee (top 10% worldwide from 11,500+ submissions).',
    result: 'Global Nominee, NASA Space Apps 2025',
    href: 'https://www.spaceappschallenge.org/2025/awards/',
    evidenceLabel: 'Official list',
  },
  {
    year: 'Apr 2025',
    category: 'leadership',
    role: 'Robotics Team Lead',
    organization: 'FAST Maze Runner, DUT',
    scope: '3-member robotics team (The Physicians)',
    coreWork: 'Coordinated chassis build, three-sensor ultrasonic alignment, power isolation with flyback diodes and a regulated rail, and on-site maze tuning before official timed runs.',
    metrics: 'Third Prize out of 20+ high school teams across Da Nang, finishing official runs with zero wall collisions.',
    result: 'Third Prize, Robotics Challenge',
    href: '/images/achievements/fast-maze-runner/01-team-award.webp',
    evidenceLabel: 'Team photo',
  },
  {
    year: 'Gen 4-6',
    category: 'leadership',
    role: 'Technical Committee Member',
    organization: 'PIRL Physics Club',
    scope: 'Le Quy Don High School for the Gifted, 2024 - Present',
    coreWork: 'Prepared and tested physics demonstrations before club sessions, troubleshooted lab equipment, walked younger members through hands-on experiments, and helped judge club contests.',
    metrics: 'Three consecutive cohorts supporting 50+ club members.',
    result: 'Three consecutive club cohorts',
    href: '/images/programs/pirl-technical-committee.webp',
    evidenceLabel: 'View certificate',
  },
  {
    year: 'Aug 2026',
    category: 'extracurricular',
    featured: true,
    role: 'Volunteer & Author',
    organization: 'Cham Nu Cuoi - Khe Chu Campaign',
    scope: '120 students at Khe Chu School, Tra Van Commune, Nam Tra My',
    coreWork: 'Joined the Tram Nu Cuoi volunteer team on August 29-30 to run group games and distribute back-to-school gifts for 120 primary students in remote Nam Tra My. Alongside the campaign, I wrote and illustrated "A Journey Through the Universe," a short children\'s book about the Moon, planets, stars, and galaxies, and donated 50 printed copies to the school.',
    metrics: '120 students reached and 50 copies of my astronomy book donated.',
    result: '120 students reached, 50 books donated',
    href: 'https://lnkd.in/p/gp4m6DbS',
    evidenceLabel: 'View post',
    images: [
      { src: '/images/community/khe-chu/01.webp', alt: 'Cham Nu Cuoi - Khe Chu volunteers and primary students outside Khe Chu School in Nam Tra My.' },
      { src: '/images/community/khe-chu/02.webp', alt: 'Volunteers running group activities for students at Khe Chu School.' },
      { src: '/images/community/khe-chu/03.webp', alt: 'Students receiving school gift packs during the Aug 2026 Khe Chu outreach weekend.' },
      { src: '/images/community/khe-chu/04.webp', alt: 'Handing out printed copies of A Journey Through the Universe to children in Tra Van Commune.' },
      { src: '/images/community/khe-chu/05.webp', alt: 'A primary student reading the illustrated astronomy book at Khe Chu School.', portrait: true },
      { src: '/images/community/khe-chu/06.webp', alt: 'Tram Nu Cuoi volunteer team closing group photo at Khe Chu School in Nam Tra My.' },
    ],
  },
  {
    year: 'Feb 2026',
    category: 'extracurricular',
    role: 'Head of Finance',
    organization: 'Nguyet Du Charity Campaign',
    scope: 'Class charity campaign, veterans nursing center in Da Nang',
    coreWork: 'Managed fundraising revenue and expense logs for our class bake sale, shared budget updates openly with classmates and parents, purchased supplies, and helped hand-deliver care packages to revolutionary veterans.',
    metrics: 'Raised VND 4.2 million and delivered 42 care packages.',
    result: 'VND 4.2M raised, 42 care packages delivered',
    href: 'https://www.linkedin.com/feed/update/urn:li:activity:7453057296861102080/',
    evidenceLabel: 'View post',
  },
];

export function getProjects(): Project[] {
  return projectBases.map((base, index) => {
    const copy = projectCopy[index];
    return {
      ...copy,
      number: base.number,
      slug: base.slug,
      variant: base.variant,
      links: base.linkTargets.map((target, linkIndex) => ({ ...target, label: copy.linkLabels[linkIndex] })),
      cover: { ...copy.cover, src: base.coverSrc },
      gallery: copy.gallery.map((asset, galleryIndex) => ({ ...asset, src: base.gallerySrc[galleryIndex] })),
    };
  });
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((project) => project.slug === slug);
}

export function getFlagshipProject(): Project {
  const project = getProject('esight');
  if (!project) throw new Error('Missing flagship project: esight');
  return project;
}

export function getSelectedEngineeringWork(): Project[] {
  const order = ['jwst-deep-space-explorer', 'astroverse', 'fast-maze-runner'];
  const projects = getProjects();
  return order.map((slug) => {
    const project = projects.find((item) => item.slug === slug);
    if (!project) throw new Error(`Missing selected project: ${slug}`);
    return project;
  });
}

export function getEngineeringExperience(): EngineeringExperience {
  return engineeringExperience;
}

export function getRecognitionItems(): RecognitionItem[] {
  return recognitionItems;
}

export function getAdditionalRecognitionItems(): RecognitionItem[] {
  return additionalRecognitionItems;
}

export function getCapabilityGroups(): CapabilityGroup[] {
  return capabilityGroups;
}

export function getLeadershipActivities(): LeadershipActivity[] {
  return leadershipActivities;
}

export const projectSlugs = projectBases.map((project) => project.slug);
