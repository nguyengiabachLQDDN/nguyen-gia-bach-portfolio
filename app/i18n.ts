export const navigation = {
  work: 'Projects',
  experience: 'Experience',
  profile: 'Skills',
  contact: 'Contact',
} as const;

const heroImageSrc = '/images/profile/nguyen-gia-bach-formal.webp';

export const homeIntro = {
  eyebrow: 'Da Nang, Vietnam',
  name: 'Nguyen Gia Bach',
  role: 'Physics student aiming for electrical and aerospace engineering',
  introduction: 'I build embedded hardware prototypes, autonomous robots, and Python web tools for real scientific datasets. I am currently a Grade 12 student in the Specialized Physics cohort at Le Quy Don High School for the Gifted, graduating in May 2027.',
  facts: [
    ['School', 'Le Quy Don High School for the Gifted (Class 12A4)'],
    ['Track', 'Electrical & aerospace engineering'],
    ['Expected graduation', 'May 2027'],
  ],
  image: {
    src: heroImageSrc,
    alt: 'Portrait of Nguyen Gia Bach wearing a dark suit and blue tie against a blue background.',
  },
  imageLabel: 'Portrait',
  work: 'View projects',
  socialLabel: 'Social profiles',
} as const;

export interface ProgramItem {
  date: string;
  title: string;
  organization: string;
  summary: string;
  credential?: {
    src: string;
    alt: string;
  };
}

interface HomeCopy {
  educationLine: string;
  programItems: ProgramItem[];
}

export const homeCopy: HomeCopy = {
  educationLine: 'Da Nang, Vietnam (2024 - May 2027 expected)',
  programItems: [
    {
      date: '14 Nov 2026',
      title: 'Explore Generative AI in Agent Platform (Codelab)',
      organization: 'GDG DevFest Mien Trung 2026',
      summary: 'Finished the afternoon hands-on generative AI and agent-platform codelab at GDG DevFest Mien Trung 2026 in Da Nang.',
      credential: {
        src: '/images/programs/devfest-2026-genai-agent-codelab.webp',
        alt: 'Certificate of Appreciation presented to Nguyen Gia Bach for completing the Codelab challenge at GDG DevFest Mien Trung 2026.',
      },
    },
    {
      date: '16 Aug 2026',
      title: 'Build with Google: AI Riser Vietnam',
      organization: 'GDG Cloud Da Nang',
      summary: 'Attended the Google AI developer community session in Da Nang covering practical Gemini application workflows.',
      credential: {
        src: '/images/programs/build-with-google-ai-riser-vietnam.webp',
        alt: 'Certificate of Appreciation awarded to Nguyen Gia Bach at Build with Google - AI Riser Vietnam on 16 August 2026.',
      },
    },
    {
      date: 'Jun 2026',
      title: 'Fulbright STEM Mentorship Program',
      organization: 'Fulbright Vietnam, U.S. Embassy Hanoi',
      summary: 'Selected mentee in a mentor-guided STEM program focused on scientific problem solving and research habits.',
      credential: {
        src: '/images/programs/fulbright-stem-mentorship.webp',
        alt: 'Certificate of Participation awarded to Nguyen Gia Bach as a mentee in the Fulbright Vietnam 2026 STEM Mentorship Program.',
      },
    },
    {
      date: '2025',
      title: 'Crack the Vibe Code (Codelab)',
      organization: 'GDG DevFest Mien Trung 2025',
      summary: 'Completed a hands-on workshop on building and testing web apps with AI coding tools.',
      credential: {
        src: '/images/programs/devfest-crack-the-vibe-code.webp',
        alt: 'Certificate of Appreciation for completing the Crack the Vibe Code workshop at GDG DevFest Mien Trung 2025.',
      },
    },
    {
      date: '2025',
      title: 'Google I/O Extended Codelab',
      organization: 'GDG Mien Trung',
      summary: 'Completed a guided coding lab during Google I/O Extended Mien Trung 2025.',
      credential: {
        src: '/images/programs/google-io-extended-codelab.webp',
        alt: 'Certificate of Appreciation for completing the Google I/O Extended Mien Trung 2025 codelab.',
      },
    },
    {
      date: 'Gen 4-6',
      title: 'PIRL Technical Committee',
      organization: 'PIRL Physics Club',
      summary: 'Three cohorts testing demonstration equipment and supporting school physics labs.',
      credential: {
        src: '/images/programs/pirl-technical-committee.webp',
        alt: 'Certificate of Contribution for serving on the PIRL Physics Club committee.',
      },
    },
    {
      date: '2024-2025',
      title: 'PIRL Glider Physics Tournament',
      organization: 'PIRL Physics Club',
      summary: 'Competed in a student glider design and flight-testing event.',
      credential: {
        src: '/images/programs/pirl-glider-tournament.webp',
        alt: 'Certificate of Attendance for the PIRL Glider Physics Tournament.',
      },
    },
  ],
};

interface CaseCopy {
  selectedWork: string;
  role: string;
  when: string;
  mode: string;
  physicalSystems: string;
  digitalProduct: string;
  contextIndex: string;
  problem: string;
  approach: string;
  contributionIndex: string;
  contributionTitle: string;
  decisionsIndex: string;
  decisionsTitle: string;
  galleryIndex: string;
  galleryTitle: string;
  evidenceIndex: string;
  outcome: string;
  lesson: string;
  stack: string;
  nextSystem: string;
  frame: string;
}

export const caseCopy: CaseCopy = {
  selectedWork: 'Selected projects',
  role: 'Role',
  when: 'When',
  mode: 'Mode',
  physicalSystems: 'Hardware prototype',
  digitalProduct: 'Web software',
  contextIndex: '01 / Context',
  problem: 'The problem',
  approach: 'Approach',
  contributionIndex: '02 / Contribution',
  contributionTitle: 'What I contributed',
  decisionsIndex: '03 / Decisions',
  decisionsTitle: 'Technical decisions',
  galleryIndex: '04 / Project gallery',
  galleryTitle: 'Evidence, interfaces, and build notes.',
  evidenceIndex: '05 / Evidence',
  outcome: 'Outcomes',
  lesson: 'What I learned',
  stack: 'System stack',
  nextSystem: 'Next project',
  frame: 'Frame',
};

export const mediaComingSoon = 'Image coming soon';

export const notFoundCopy = {
  eyebrow: '404 / Page not found',
  title: 'Nothing at this address.',
  message: 'The page may have moved, or the address may be incomplete.',
  action: 'Return to portfolio',
} as const;

export const metadataCopy = {
  title: 'Nguyen Gia Bach | Engineering, Physics & Computing',
  description: 'Engineering portfolio of Nguyen Gia Bach, a high school physics student in Da Nang building embedded hardware, autonomous robots, and scientific web tools.',
  shortDescription: 'Engineering, physics, and software projects from Da Nang, Vietnam.',
  imageAlt: 'Nguyen Gia Bach engineering portfolio preview',
  personDescription: 'High school physics student in Da Nang building embedded prototypes, robotics firmware, and Python web applications for scientific data.',
  school: 'Le Quy Don High School for the Gifted, Da Nang',
} as const;

export function projectPath(slug: string) {
  return `/projects/${slug}`;
}
