export const profile = {
  name: 'Connor Cook',
  role: 'Software Developer',
  location: 'Cincinnati, OH',
  initials: 'CC',
  tagline:
    'I am a software developer based in Cincinnati, OH with a passion for building cutting edge, user-friendly applications.',
  email: 'cookconnor55@gmail.com',
  resumeUrl: '/resume.pdf',
  socials: {
    github: 'https://github.com/your-github-username',
    linkedin: 'https://www.linkedin.com/in/your-linkedin-username',
  },
};

export const about = {
  blurb: [
    `My name is Connor, I am an IT Professional based in Cincinnati, OH with a Bachelor of 
      Science in Software Development. I currently work as a Systems Administrator at Spiraledge`,
    `I develop and maintain web applications for small business in the Cincinnati Area.I am always open to professional opportunities in Software Development as well as contract and freelance work`,
  ],
  highlights: [
    { label: 'Based in', value: 'Cincinnati, OH' },
    { label: 'Focus', value: 'Full-stack web development, Mobile Application Development' },
    { label: 'Stack', value: 'React · Node · TypeScript · JavaScript · React Native · HTML · CSS · JavaScript · Java · C# · SQL' },
    { label: 'Open to', value: 'Full-time & contract work' },
  ],
};

export const skills = [
  'JavaScript',
  'TypeScript',
  'React', 
  'React Native',
  'Node.js',
  'Express',
  'REST APIs',
  'Git',
  'CI/CD',
];

export const projects = [
  {
    title: 'cookconnor.com',
    description:
      'This portfolio site is built with React, Vite, styled-components, and a small Express API. I use this site to showcase my projects and upload things I find interesting.',
    tags: ['React', 'Vite', 'styled-components', 'Express'],
    link: 'https://github.com/your-github-username/cookconnorcom',
  },
  {
    title: 'WildcatPortapotti',
    description:
      'A small business in Blanchester, OH that provides portable toilet units for events and construction sites.',
    tags: ['React.js', 'JacaScript', 'Node', 'PostgreSQL'],
    link: '#',
  },
  {
    title: 'Astro Defense Game',
    description:
      'A simple game I created with the use of Cursor AI, for testing and to make something new and fun!',
    tags: ['React', 'JavaScript', 'TypeScript', 'Three.js', 'Cursor AI'],
    link: '#',
  },
];

export const experience = [
  {
    role: 'Systems Administrator',
    company: 'Spiraledge',
    period: 'Feb 2026 — Present',
    bullets: [
      'Maintain hardware and software inventory for Swimoutlet.com, EverydayYoga,com, Tend.com and LiveWild.com',
      'Purchase and deliver technicals solutions for over 500 on-site and remote workers',
      'Design modernization efforts for IT solutions and infrastructure for both employees and the company fulfillment center',
      'Design, implement and support internal web applications for employee quality of life improvements, such as a form for requesting technical support'
    ],
  },
  {
    role: 'Lead Developer',
    company: 'Wildcat Portapotti',
    period: 'April 2023 — Present',
    bullets: [
      'Designed, developed, and deployed a full-featured web platform to manage online ordering and invoicing for unit rentals',
      'Serve as the sole developer responsible for maintaining site reliability, implementing new features, and ensuring the performance and security of all systems',
      'Built custom tools to support business operations, including order processing, invoicing workflows, and customer data management',
      'Continuously monitor system health and user feedback to iterate and improve the platform for optimal business impact'
    ],
  },
  {
    role: 'Software Developer Co-Op',
    company: 'Yaskawa Motoman Robotics',
    period: 'January 2020 - April 2020',
    bullets: [
      'Partnered with senior members of the development team to perform bug and penetration testing on newly developed applications',
      'Oversaw company cybersecurity reporting, drafted new reports and presented findings to IT leadership',
      'Assisted with phishing simulation exercises to assist in reducing company cybersecurity vulnerabilities'
    ],
  },
  {
    role: 'Knowledge Manager',
    company: 'Atos | Northrop Grumman',
    period: 'Nov 2021 - Feb 2026',
    bullets: [
      'Authored and maintain over 100 knowledge base articles for Northrop Grumman’s IT help desk, streamlining issue resolution processes',
      'Collaborated with customers and stakeholders to ensure deliverables were provided efficiently and correctly',
      'Designed and delivered training documentation, improved onboarding efficiency and mentored new team members',
      'Generated detailed reports on agent success and presented findings to IT leadership for process improvement and corrective action'
    ],
  }
];

export const navLinks = [
  { kind: 'route', to: '/experience', label: 'Experience' },
  { kind: 'route', to: '/projects', label: 'Projects' },
];
