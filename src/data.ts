export type PageId = 'about' | 'publication'

export const profile = {
  name: 'Yancheng Cao',
  nameZh: '曹焰铖',
  title:
    'AI for Well-being · Mental Resilience\nBridging the Gap Between Humans & Technology',
  email: 'yanchengc@iis-lab.org',
  emailDisplay: 'yanchengc [at] iis-lab [dot] org',
  photo: '/images/profile.png',
  bio: `Hi, welcome to Yancheng's website! 感谢你点进来 :)

I'm Yancheng, or you can call me Oliver. I am an incoming Ph.D. student at The University of Tokyo, where I will join the [IIS Lab](https://iis-lab.org/) advised by Prof. [Koji Yatani](https://iis-lab.org/member/koji-yatani/). I aspire to be an independent HCI researcher.

I received my master's degree from the College of Design and Innovation at Tongji University and my bachelor's degree from the School of Pharmaceutical Sciences at Wenzhou Medical University. Leveraging my interdisciplinary background, my research interests lie in: a) **Fostering Well-being**: Crafting innovative systems that bridge the gap between advanced technology and human well-being, with a recent focus on self-support, exploration, and resilience; and b) **Change the Game**: Harnessing generative AI to create novel interactive experiences that reimagine conventional HCI paradigms across various media.

Outside of research, I also enjoy doing occasional design work—such as branding, poster design, and 3D modeling.`,
  links: [
    {
      label: 'Google Scholar',
      href: 'https://scholar.google.com/citations?user=C9_5JYYAAAAJ&hl=zh-CN&oi=ao',
      icon: 'scholar' as const,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/yancheng-cao-265364321',
      icon: 'linkedin' as const,
    },
    { label: 'CV', href: '/CV_Yancheng-Cao.pdf', icon: 'cv' as const },
  ],
}

export const newsItems = [
  {
    date: '2026.11',
    text: 'Arrived at The University of Tokyo to join the IIS Lab and start a new chapter as a research student. Super excited for the journey ahead!',
  },
  {
    date: '2026.06',
    text: 'Our paper "MemoryLib" on human-AI collaborative personal memory meaning-making was published in ACM IMWUT — huge congrats to my collaborators!',
  },
  {
    date: '2026.05',
    text: 'Our paper "An EEG Dataset for Understanding Driving Expertise from Naturalistic Urban Road Experiments" was published in Scientific Data.',
  },
  {
    date: '2026.04',
    text: 'My first-author full paper "More Than Decision Support" on patients\' longitudinal LLM usage in healthcare was published in ACM CHI 2026.',
  },
  {
    date: '2025.11',
    text: 'My co-first-author paper "WatchGuardian" on personalized smartwatch just-in-time interventions was accepted to ACM HEALTH.',
  },
  {
    date: '2025.06',
    text: 'Our paper on AI assistance for people with blindness and low vision was published in npj Artificial Intelligence.',
  },
  {
    date: '2025.03',
    text: 'My first-author full paper on LLM-simulated immersive spaces for autistic children was published in ACM IUI 2025.',
  },
]

export type Publication = {
  title: string
  authors: string[]
  highlightAuthor: string
  year: number
  venue: string
  venueShort: string
  url: string
  pdf?: string
  tags: string[]
  image?: string
  /** Number of leading authors with equal contribution (marked with *) */
  coFirstAuthors?: number
  /** Non-HCI work: shown collapsed at the bottom of the Publication page */
  minor?: boolean
}

export const publications: Publication[] = [
  {
    title:
      'MemoryLib: A Human-AI Collaborative Approach to Support Personalized Memory Meaning-Making Process',
    authors: [
      'Xiangrong Zhu',
      'Jingwei Sun',
      'Yuan Xu',
      'Huanyi Wan',
      'Jiawen Zhang',
      'Yancheng Cao',
      'Liuxin Zhang',
      'Yu Zhang',
      'Qianying Wang',
      'Xin Tong',
    ],
    highlightAuthor: 'Yancheng Cao',
    year: 2026,
    venue: 'Proceedings of the ACM on Interactive, Mobile, Wearable and Ubiquitous Technologies (IMWUT), Vol. 10, No. 2',
    venueShort: "IMWUT'26",
    url: 'https://dl.acm.org/doi/abs/10.1145/3810195',
    pdf: 'https://dl.acm.org/doi/pdf/10.1145/3810195',
    tags: ['human-AI collaboration', 'personal memory', 'meaning-making'],
    image: '/images/pubs/memorylib.jpg',
  },
  {
    title:
      'An EEG Dataset for Understanding Driving Expertise from Naturalistic Urban Road Experiments',
    authors: [
      'Jiangtao Gong',
      'Yueteng Yu',
      'Yancheng Cao',
      'Ruoxuan Yang',
      'Xiang Chang',
      'Haoming Tang',
      'Xiaoji Zheng',
      'Yiyao Liu',
      'Shanhe You',
      'Chen Zheng',
      'Guyue Zhou',
    ],
    highlightAuthor: 'Yancheng Cao',
    year: 2026,
    venue: 'Scientific Data',
    venueShort: "Sci. Data'26",
    url: 'https://www.nature.com/articles/s41597-026-07223-1',
    tags: ['EEG', 'driving expertise', 'dataset'],
    image: '/images/pubs/eeg-driving.jpg',
  },
  {
    title:
      "More Than Decision Support: Exploring Patients' Longitudinal Usage of Large Language Models in Real-World Healthcare-Seeking Journeys",
    authors: [
      'Yancheng Cao',
      'Yishu Ji',
      'Yue Fu',
      'Sahiti Dharmavaram',
      'Meghan Turchioe',
      'Natalie C. Benda',
      'Lena Mamykina',
      'Yuling Sun',
      'Xuhai Xu',
    ],
    highlightAuthor: 'Yancheng Cao',
    year: 2026,
    venue: "Full paper in ACM CHI'26",
    venueShort: "CHI'26",
    url: 'https://dl.acm.org/doi/abs/10.1145/3772318.3791946',
    pdf: 'https://dl.acm.org/doi/pdf/10.1145/3772318.3791946',
    tags: ['large language models', 'health information seeking', 'longitudinal study'],
    image: '/images/pubs/llm-health-journey.jpg',
  },
  {
    title:
      'AI System Facilitates People with Blindness and Low Vision in Interpreting and Experiencing Unfamiliar Environments',
    authors: [
      'Haozhe Lin',
      'Jiangtao Gong',
      'Yu Wang',
      'Jinsong Zhang',
      'Bing Bai',
      'Yan Zhang',
      'Luyao Wang',
      'Chenyu Wei',
      'Yancheng Cao',
      'Kun Li',
      'Ruqi Huang',
      'Guyue Zhou',
    ],
    highlightAuthor: 'Yancheng Cao',
    year: 2025,
    venue: 'npj Artificial Intelligence, Vol. 1, Article 7',
    venueShort: "npj AI'25",
    url: 'https://www.nature.com/articles/s44387-025-00006-w',
    tags: ['accessibility', 'blindness and low vision', 'AI assistance'],
    image: '/images/pubs/blv-ai.jpg',
  },
  {
    title:
      "Designing LLM-Simulated Immersive Spaces to Enhance Autistic Children's Social Affordances Understanding in Traffic Settings",
    authors: [
      'Yancheng Cao',
      'Yangyang He',
      'Yonglin Chen',
      'Menghan Chen',
      'Shanhe You',
      'Yulin Qiu',
      'Min Liu',
      'Chuan Luo',
      'Chen Zheng',
      'Xin Tong',
      'Jing Liang',
      'Jiangtao Gong',
    ],
    highlightAuthor: 'Yancheng Cao',
    year: 2025,
    venue: "Full paper in ACM IUI'25",
    venueShort: "IUI'25",
    url: 'https://dl.acm.org/doi/abs/10.1145/3708359.3712142',
    pdf: 'https://dl.acm.org/doi/pdf/10.1145/3708359.3712142',
    tags: ['autistic children', 'LLM simulation', 'immersive space', 'social affordance'],
    image: '/images/pubs/airoad.jpg',
  },
  {
    title:
      'WatchGuardian: Enabling User-Defined Personalized Just-in-Time Intervention on Smartwatch',
    authors: [
      'Ying Lei',
      'Yancheng Cao',
      'Will Ke Wang',
      'Yuanzhe Dong',
      'Changchang Yin',
      'Weidan Cao',
      'Ping Zhang',
      'Jingzhe Yang',
      'Bingsheng Yao',
      'Yifan Peng',
      'Chunhua Weng',
      'Randy Auerbach',
      'Lena Mamykina',
      'Dakuo Wang',
      'Yuntao Wang',
      'Xuhai Xu',
    ],
    highlightAuthor: 'Yancheng Cao',
    coFirstAuthors: 2,
    year: 2025,
    venue: 'ACM Transactions on Computing for Healthcare',
    venueShort: "HEALTH'25",
    url: 'https://dl.acm.org/doi/abs/10.1145/3788689',
    pdf: 'https://dl.acm.org/doi/pdf/10.1145/3788689',
    tags: ['just-in-time intervention', 'smartwatch', 'personalization'],
    image: '/images/pubs/watchguardian.jpg',
  },
  {
    title:
      'Touch-and-Heal: Data-Driven Affective Computing in Tactile Interaction with Robotic Dog',
    authors: [
      'Shihui Guo',
      'Lishuang Zhan',
      'Yancheng Cao',
      'Chen Zheng',
      'Guyue Zhou',
      'Jiangtao Gong',
    ],
    highlightAuthor: 'Yancheng Cao',
    year: 2023,
    venue: 'Proceedings of the ACM on Interactive, Mobile, Wearable and Ubiquitous Technologies (IMWUT), Vol. 7, No. 2',
    venueShort: "IMWUT'23",
    url: 'https://dl.acm.org/doi/abs/10.1145/3596258',
    pdf: 'https://dl.acm.org/doi/pdf/10.1145/3596258',
    tags: ['affective computing', 'tactile interaction', 'robotic dog'],
    image: '/images/pubs/touch-and-heal.jpg',
  },
  {
    title:
      'Enable Natural Tactile Interaction for Robot Dog Based on Large-Format Distributed Flexible Pressure Sensors',
    authors: [
      'Lishuang Zhan',
      'Yancheng Cao',
      'Qitai Chen',
      'Haole Guo',
      'Jiasi Gao',
      'Yiyue Luo',
      'Shihui Guo',
      'Guyue Zhou',
      'Jiangtao Gong',
    ],
    highlightAuthor: 'Yancheng Cao',
    year: 2023,
    venue: "IEEE ICRA'23",
    venueShort: "ICRA'23",
    url: 'https://arxiv.org/abs/2303.07595',
    pdf: 'https://arxiv.org/pdf/2303.07595',
    tags: ['tactile sensing', 'flexible pressure sensors', 'robot dog'],
    image: '/images/pubs/robot-dog-tactile.jpg',
  },
  {
    title:
      'Lovastatin Prevents Depressive Behaviors and Increased Hippocampal Neurogenesis in Streptozotocin-Induced Diabetic Mice',
    authors: [
      'Cong-Rong Tang',
      'Xu-Ben Yu',
      'Hai-Na Zhang',
      'Yan-Cheng Cao',
      'Fan Yang',
      'Lei-Mei Xu',
      'Ruo-Lan Sun',
      'Zi Ye',
      'Ye-Xuan Wang',
      'Jin Liang',
    ],
    highlightAuthor: 'Yan-Cheng Cao',
    year: 2020,
    venue: 'Pharmacology, 105(5-6), 339-348',
    venueShort: "Pharmacology'20",
    url: 'https://karger.com/pha/article/105/5-6/339/267831',
    tags: ['depression', 'diabetes', 'neurogenesis'],
    minor: true,
  },
  {
    title:
      'Atorvastatin Ameliorates Depressive Behaviors and Neuroinflammatory in Streptozotocin-Induced Diabetic Mice',
    authors: [
      'Hai-Na Zhang',
      'Xu-Ben Yu',
      'Cong-Rong Tang',
      'Yan-Cheng Cao',
      'Fan Yang',
      'Lei-Mei Xu',
      'Ruo-Lan Sun',
      'Ye-Xuan Wang',
      'Jing Liang',
    ],
    highlightAuthor: 'Yan-Cheng Cao',
    year: 2020,
    venue: 'Psychopharmacology, 237(3), 695-705',
    venueShort: "Psychopharmacology'20",
    url: 'https://link.springer.com/article/10.1007/s00213-019-05406-w',
    tags: ['depression', 'diabetes', 'neuroinflammation'],
    minor: true,
  },
]

export const navItems: {
  id: PageId
  label: string
  icon: 'person' | 'book'
}[] = [
  { id: 'about', label: 'About', icon: 'person' },
  { id: 'publication', label: 'Publication', icon: 'book' },
]
