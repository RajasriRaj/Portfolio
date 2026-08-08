/**
 * ============================================================
 * PORTFOLIO DATA — edit this file to update your website
 * ============================================================
 * Replace placeholders and empty fields as your career grows.
 * Add / remove / reorder items in the arrays below; the UI updates
 * automatically. No component changes required for normal updates.
 * ============================================================
 */

export const portfolioData = {
  seo: {
    title: 'Rajasri Theertham | Full Stack Developer',
    description:
      'Rajasri Theertham — Full Stack Developer and GenAI Enthusiast. B.Tech CSE graduate from Sri Venkateswara College of Engineering, Tirupati. Experience at IIT Tirupati TIH and Jio Institute.',
    ogImage: '/og-image.svg',
    keywords:
      'Rajasri Theertham, full stack developer, GenAI, LiDAR, UIF, IIT Tirupati, Tirupati, portfolio',
  },

  personal: {
    name: 'Rajasri Theertham',
    title: 'Full Stack Developer | GenAI Enthusiast',
    tagline: 'Building useful software across apps, the web, and generative AI.',
    shortIntro:
      'B.Tech CSE graduate (CGPA 9.4/10) with hands-on experience at IIT Tirupati TIH in LiDAR lab work and full-stack development, plus GenAI training at Jio Institute.',
    bio: 'I am Rajasri Theertham, a Computer Science & Engineering graduate from Sri Venkateswara College of Engineering, Tirupati (2021–2025, CGPA 9.4/10). After campus placement, I joined IIT Tirupati Technology Innovation Hub — starting as a Trainee, then working as a LiDAR Lab Engineer, and later as a Full Stack Developer. In July 2026 I completed a Generative AI course at Jio Institute, Mumbai. I was also a University Innovation Fellow and an IEEE Computer Society Student Member.',
    careerInterests:
      'Full-stack development, generative AI applications, and technology that connects software with real-world lab and geospatial systems.',
    currentFocus:
      'Growing as a Full Stack Developer and applying GenAI in practical products and research-driven projects.',
    futureGoals:
      '[YOUR FUTURE GOALS] Update this when you are ready — e.g. roles you want next.',
    profileImage: '/profile-placeholder.svg',
    resume: '/resume/my-resume.pdf',
    email: 'theerthamrajasri@gmail.com',
    location: 'Tirupati, Andhra Pradesh, India',
    availability: 'Open to opportunities',
  },

  // GitHub / LinkedIn left empty for now — add real URLs later
  socialLinks: [
    { name: 'Email', url: 'mailto:theerthamrajasri@gmail.com', icon: 'email' },
    // { name: 'GitHub', url: '', icon: 'github' },
    // { name: 'LinkedIn', url: '', icon: 'linkedin' },
  ],

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ],

  stats: [
    { label: 'Years of Experience', value: '1+', icon: 'clock' },
    { label: 'Projects Completed', value: '3+', icon: 'folder' },
    { label: 'Core Skills', value: '6+', icon: 'code' },
    { label: 'Fellowships / Memberships', value: '2+', icon: 'trophy' },
  ],

  skills: [
    { name: 'App Development', category: 'Software Development', level: 'Advanced' },
    { name: 'Web Page Development', category: 'Software Development', level: 'Advanced' },
    { name: 'Full Stack Development', category: 'Software Development', level: 'Intermediate' },
    { name: 'Working with Laser in Lab', category: 'Laboratory & Hardware', level: 'Advanced' },
    { name: 'LiDAR Systems', category: 'Laboratory & Hardware', level: 'Advanced' },
    { name: 'Generative AI', category: 'AI / GenAI', level: 'Intermediate' },
    { name: 'Geospatial LLM Applications', category: 'AI / GenAI', level: 'Intermediate' },
  ],

  skillCategoryOrder: [
    'Software Development',
    'Laboratory & Hardware',
    'AI / GenAI',
  ],

  experience: [
    {
      id: 'exp-1',
      company: 'Jio Institute',
      role: 'Generative AI Course Participant',
      location: 'Mumbai, India',
      startDate: 'July 2026',
      endDate: 'July 2026',
      description:
        'Completed a Generative AI course focused on modern GenAI concepts and practical applications.',
      responsibilities: [
        'Learned core Generative AI concepts and workflows.',
        'Explored practical use cases of GenAI in real products and systems.',
      ],
      technologies: ['Generative AI', 'LLMs'],
      achievements: [
        'Completed GenAI training at Jio Institute, Mumbai.',
      ],
    },
    {
      id: 'exp-2',
      company: 'IIT Tirupati Technology Innovation Hub (TIH)',
      role: 'Full Stack Developer',
      location: 'Tirupati, India',
      startDate: 'April 2026',
      endDate: 'June 2026',
      description:
        'Worked as a Full Stack Developer building and improving web and application experiences at IIT Tirupati TIH.',
      responsibilities: [
        'Developed and supported full-stack features for internal and project needs.',
        'Worked across web page and application development workflows.',
      ],
      technologies: ['Web Development', 'App Development', 'Full Stack Development'],
      achievements: [
        'Contributed as Full Stack Developer after lab engineering experience at the same organization.',
      ],
    },
    {
      id: 'exp-3',
      company: 'IIT Tirupati Technology Innovation Hub (TIH)',
      role: 'LiDAR Lab Engineer',
      location: 'Tirupati, India',
      startDate: 'May 2025',
      endDate: 'April 2026',
      description:
        'Worked as a LiDAR Lab Engineer for one year, supporting laboratory systems and technical project work including hands-on laser-related activities.',
      responsibilities: [
        'Supported LiDAR lab operations and technical experiments.',
        'Worked directly with laser systems in the lab environment.',
        'Contributed to research and engineering project activities in the hub.',
      ],
      technologies: ['LiDAR', 'Laser Systems', 'Laboratory Engineering'],
      achievements: [
        'Completed one year as LiDAR Lab Engineer at IIT Tirupati TIH.',
      ],
    },
    {
      id: 'exp-4',
      company: 'IIT Tirupati Technology Innovation Hub (TIH)',
      role: 'Trainee',
      location: 'Tirupati, India',
      startDate: 'March 2025',
      endDate: 'April 2025',
      description:
        'Joined IIT Tirupati TIH as a Trainee after campus placement and completed a two-month training period.',
      responsibilities: [
        'Underwent structured training at the Technology Innovation Hub.',
        'Built foundational understanding of lab and project workflows.',
      ],
      technologies: ['Laboratory Systems', 'Technical Training'],
      achievements: [
        'Transitioned from Trainee into the LiDAR Lab Engineer role.',
      ],
    },
  ],

  projects: [
    {
      id: 'proj-1',
      title: 'Indoor Navigation App',
      shortDescription:
        'An application designed to support indoor navigation and wayfinding.',
      detailedDescription:
        'Developed an Indoor Navigation App focused on helping users navigate indoor spaces. This project strengthened my app development skills and practical product-building experience.',
      image: '/projects/project-placeholder.svg',
      technologies: ['App Development'],
      github: '',
      demo: '',
      video: '',
      category: 'App Development',
      featured: true,
    },
    {
      id: 'proj-2',
      title: 'Acousto Optic Modulation',
      shortDescription:
        'Laboratory project involving lasers and acousto-optic modulation.',
      detailedDescription:
        'Worked on Acousto Optic Modulation with direct hands-on experience using lasers in the lab. This project connects optical systems work with practical experimental engineering.',
      image: '/projects/project-placeholder.svg',
      technologies: ['Laser Systems', 'Acousto-Optic Modulation', 'Laboratory Work'],
      github: '',
      demo: '',
      video: '',
      category: 'Laboratory / Research',
      featured: true,
    },
    {
      id: 'proj-3',
      title: 'Geo Spatial LLM Web Page',
      shortDescription:
        'A web experience for geospatial workflows powered by large language models.',
      detailedDescription:
        'Developing a Geo Spatial LLM Web Page that combines web development with generative AI for geospatial use cases. The work explores how LLMs can support geospatial information and interaction through a web interface.',
      image: '/projects/project-placeholder.svg',
      technologies: ['Web Development', 'LLMs', 'Geospatial AI'],
      github: '',
      demo: '',
      video: '',
      category: 'AI / Web',
      featured: true,
    },
  ],

  projectCategories: ['App Development', 'Laboratory / Research', 'AI / Web'],

  education: [
    {
      id: 'edu-1',
      degree: 'B.Tech in Computer Science & Engineering',
      institution: 'Sri Venkateswara College of Engineering',
      location: 'Tirupati, Andhra Pradesh, India',
      startYear: '2021',
      endYear: '2025',
      grade: 'CGPA 9.4 / 10',
      description:
        'Undergraduate program in Computer Science & Engineering with strong academics and active involvement in innovation and technical communities.',
      coursework: [
        'Data Structures & Algorithms',
        'Operating Systems',
        'Database Management Systems',
        'Computer Networks',
      ],
      achievements: [
        'Graduated with CGPA 9.4 / 10',
        'University Innovation Fellow (Stanford d.school / UIF)',
        'IEEE Computer Society Student Member',
      ],
    },
  ],

  achievements: [
    {
      id: 'ach-uif',
      title: 'University Innovation Fellow (UIF)',
      organization: 'Stanford d.school / DesignLab, University of Twente',
      date: 'B.Tech Final Year (2024–2025)',
      category: 'Fellowship',
      description:
        'Selected as a University Innovation Fellow. UIF is a global initiative that trains students to become agents of change in higher education. Originally created in 2012 by Stanford University’s d.school and now hosted globally through the DesignLab at the University of Twente, the program equips student and faculty teams with design thinking and innovation skills to improve their campus ecosystems. Fellows complete online training, design and implement real-world campus projects, and connect with a global community.',
      image: '',
      link: '',
    },
    {
      id: 'ach-twente',
      title: 'UIF Final Project Presentation — Netherlands',
      organization: 'University of Twente',
      date: 'B.Tech Final Year (2024–2025)',
      category: 'Conference',
      description:
        'Presented the final UIF project at the University of Twente in the Netherlands and represented Sri Venkateswara College of Engineering on an international stage.',
      image: '',
      link: '',
    },
    {
      id: 'ach-ieee',
      title: 'IEEE Computer Society Student Member',
      organization: 'IEEE Computer Society',
      date: 'During B.Tech',
      category: 'Membership',
      description:
        'Active IEEE Computer Society Student Member during undergraduate studies, engaging with the technical community and related programs.',
      image: '',
      link: '',
    },
  ],

  certifications: [
    {
      id: 'cert-1',
      name: 'Generative AI Course',
      issuer: 'Jio Institute, Mumbai',
      date: 'July 2026',
      credentialId: '',
      link: '',
      image: '',
    },
  ],

  contact: {
    heading: "Let's build something useful",
    subheading:
      'Have a role, collaboration, or idea in mind? Send a message — I read every note carefully.',
    formEndpoint: '',
    mailtoFallback: true,
  },

  footer: {
    tagline: 'Designed & Built by Rajasri Theertham',
    note: 'Crafted for clarity, performance, and easy long-term updates.',
  },
}

export default portfolioData
