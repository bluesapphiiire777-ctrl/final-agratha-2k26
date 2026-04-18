import { LucideIcon, Cpu, Brain, Zap, Settings2, Building2, FlaskConical, LayoutGrid, Radar } from 'lucide-react';

export interface Event {
  id: string;
  title: string;
  department: string;
  type: 'Technical' | 'Non-Technical' | 'Workshop' | 'Competition';
  time: string;
  duration: string;
  venue: string;
  description: string;
  longDescription?: string;
  day: number;
  status?: 'Upcoming' | 'Ongoing' | 'Completed';
  participants?: string;
  registrationFee?: string;
  lastDateToRegister?: string;
  rules?: string[];
  image?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department?: string;
  type: 'Faculty' | 'Student' | 'Principal' | 'HOD';
  image: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  title: string;
  category: string;
}

export interface DepartmentWinner {
  deptId: string;
  name: string;
  description: string;
  winners: { name: string; event: string; position: string; }[];
  images: string[];
}

export const DEP_WINNERS_DATA: DepartmentWinner[] = [
  {
    deptId: 'CSE',
    name: 'Computer Science and Engineering (CSE)',
    description: 'Participants from the Computer Science and Engineering department demonstrated strong analytical and problem-solving abilities across coding and technical events. Their performance reflected a clear understanding of core concepts and practical implementation.',
    winners: [
      { name: 'Arjun Mehta', event: 'Ultimate Debugger', position: 'First Place' },
      { name: 'Priya Sharma', event: 'Web Weaver', position: 'Second Place' },
      { name: 'Rahul V.', event: 'Code Conquest', position: 'First Place' },
    ],
    images: [
      'https://picsum.photos/seed/csewin1/400/500',
      'https://picsum.photos/seed/csewin2/400/500',
      'https://picsum.photos/seed/csewin3/400/500',
    ]
  },
  {
    deptId: 'AIML',
    name: 'Artificial Intelligence and Machine Learning (AIML)',
    description: 'Students from the AIML department showcased innovative thinking and data-driven approaches in their respective events. Their participation emphasized the application of emerging technologies to solve structured challenges.',
    winners: [
      { name: 'Siddharth Rao', event: 'Neural Nexus', position: 'First Place' },
      { name: 'Ananya G.', event: 'Visionary Models', position: 'First Place' },
    ],
    images: [
      'https://picsum.photos/seed/aiwin1/400/500',
      'https://picsum.photos/seed/aiwin2/400/500',
    ]
  },
  {
    deptId: 'EEE',
    name: 'Electrical and Electronics Engineering (EEE)',
    description: 'EEE participants demonstrated a strong foundation in technical design and execution. Their performance in circuit-based and analytical events highlighted precision and clarity in approach.',
    winners: [
      { name: 'Vikram Singh', event: 'Power Path', position: 'First Place' },
      { name: 'Neha K.', event: 'Spark Solutions', position: 'Runner Up' },
    ],
    images: [
      'https://picsum.photos/seed/eeewin1/400/500',
      'https://picsum.photos/seed/eeewin2/400/500',
    ]
  },
  {
    deptId: 'EC',
    name: 'Electronics and Communication Engineering (EC)',
    description: 'Participants from EC engaged in communication-focused and technical events, reflecting both theoretical knowledge and practical adaptability.',
    winners: [
      { name: 'Karthik S.', event: 'Signal Surge', position: 'First Place' },
      { name: 'Meera J.', event: 'Radar Run', position: 'First Place' },
    ],
    images: [
      'https://picsum.photos/seed/ecwin1/400/500',
      'https://picsum.photos/seed/ecwin2/400/500',
    ]
  },
  {
    deptId: 'Mechanical',
    name: 'Mechanical Engineering',
    description: 'Mechanical Engineering students performed across design-oriented and practical events, demonstrating applied understanding and structured problem-solving skills.',
    winners: [
      { name: 'Aman Deep', event: 'Torque Titan', position: 'First Place' },
      { name: 'Suresh M.', event: 'Dynamic Design', position: 'Second Place' },
    ],
    images: [
      'https://picsum.photos/seed/mechwin1/400/500',
      'https://picsum.photos/seed/mechwin2/400/500',
    ]
  },
  {
    deptId: 'Civil',
    name: 'Civil Engineering',
    description: 'Civil Engineering participants contributed through events focused on planning, structural thinking, and execution, reflecting discipline-specific knowledge and application.',
    winners: [
      { name: 'Rohit K.', event: 'Sky Pillar', position: 'First Place' },
      { name: 'Sushma G.', event: 'Urban Planner', position: 'First Place' },
    ],
    images: [
      'https://picsum.photos/seed/civilwin1/400/500',
      'https://picsum.photos/seed/civilwin2/400/500',
    ]
  },
  {
    deptId: 'CSD',
    name: 'Computer Science and Design (CSD)',
    description: 'CSD participants combined creativity with technical execution, performing well in design-oriented challenges and interactive problem-solving events.',
    winners: [
      { name: 'Aditi V.', event: 'Creative UI', position: 'First Place' },
      { name: 'Varun S.', event: 'Visual Identity', position: 'First Place' },
    ],
    images: [
      'https://picsum.photos/seed/csdwin1/400/500',
      'https://picsum.photos/seed/csdwin2/400/500',
    ]
  },
  {
    deptId: 'BasicScience',
    name: 'Basic Science',
    description: 'Students from Basic Science departments demonstrated strong conceptual understanding and analytical thinking in foundational and interdisciplinary events.',
    winners: [
      { name: 'Ishaan P.', event: 'Atomic Art', position: 'First Place' },
      { name: 'Kavita R.', event: 'Quantum Quest', position: 'Second Place' },
    ],
    images: [
      'https://picsum.photos/seed/sciwin1/400/500',
      'https://picsum.photos/seed/sciwin2/400/500',
    ]
  },
];

export const DEPARTMENTS = {
  CSE: { color: '#702ae1', icon: Cpu },
  CSD: { color: '#0050d4', icon: LayoutGrid },
  AIML: { color: '#994100', icon: Brain },
  EEE: { color: '#eab308', icon: Zap },
  EC: { color: '#ef4444', icon: Radar },
  Mechanical: { color: '#f97316', icon: Settings2 },
  Civil: { color: '#10b981', icon: Building2 },
  BasicScience: { color: '#6366f1', icon: FlaskConical },
} as const;

export const DEPARTMENTS_LIST = [
  { id: 'CSE', name: 'Department of Computer Science Engineering', short: 'CSE', icon: Cpu, color: '#702ae1' },
  { id: 'CSD', name: 'Department of Computer Science & Design', short: 'CSD', icon: LayoutGrid, color: '#0050d4' },
  { id: 'AIML', name: 'Department of Artificial Intelligence & Machine Learning', short: 'AIML', icon: Brain, color: '#994100' },
  { id: 'EEE', name: 'Department of Electrical & Electronics Engineering', short: 'EEE', icon: Zap, color: '#eab308' },
  { id: 'EC', name: 'Department of Electronics & Communication', short: 'EC', icon: Radar, color: '#ef4444' },
  { id: 'Mechanical', name: 'Department of Mechanical Engineering', short: 'MECH', icon: Settings2, color: '#f97316' },
  { id: 'Civil', name: 'Department of Civil Engineering', short: 'CIVIL', icon: Building2, color: '#10b981' },
  { id: 'BasicScience', name: 'Department of Basic Science', short: 'SCIENCE', icon: FlaskConical, color: '#6366f1' },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'p1',
    name: 'Dr. Alexander Graham',
    role: 'Principal, AGMR',
    type: 'Principal',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBojP5ukrjiaOSJRVUTCDKT5toTCnouqymkB7CS6otkM0qVj2mFWZLsrjp2U4EQnQUP1FMPh7Jnl2CAFTxMb-IK-nv_KoLbwm4g_dDwyz1-4YFsDxfdoIMFYUjOd193DchjTh11UVd1DnFm4o2CNZipblTHNQcGWsuSaSNMXligFawbKLEgnXS2-HCZ2TnVuL0Hi5M2loMQ3KC9cSw_dBZAJjSeMC92ZrAGMtiwXZPZhIujj1pZih6ssW2hc9FaiTMmzHXzRo6Kb5U'
  },
  {
    id: 'h1',
    name: 'Dr. Sarah Jenkins',
    role: 'HOD, CSE',
    department: 'CSE',
    type: 'HOD',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBq-KnpeBJ5pjMM0ZWIAS7KJ4pVLV_m2ECnUHhjhIzKMeWciG1TmCjFu-Auq18mKI8STzobLR-j5Z6dMhoLdGo63TdnVHvLvFKFbB6S2HR6hYXYFfCf8aoQNMz5c_F87EMEiPot3rCxQFHUPoVlo33Oc0tkMVj-Mx2oGtYBJYVQFNy39eyc-dcUTKvSUyNkSpjYMpnkrRuKsDXxzvcpuKk9zFRcu9TJloqAj2UELY8ZiRGS9neNyMsbz9OmKrA-6PB1fNbPBdNRnqU'
  },
  {
    id: 'h2',
    name: 'Prof. David Chen',
    role: 'HOD, AIML',
    department: 'AIML',
    type: 'HOD',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9APq_Ivclo7wloOjBo4IKZW_ImEdYmuLBp9kau0OF-8xEIGQsK-CcWetMGM8LW6F4VZHnSJ5_is_M-PqxvFqa6eVGWiE0gJIhDqzC4Yfl6BwFK4e67X9499sK4OAPqnoY5ZxVkWEbGp6Q_s4j_ki0J_--47b6hykzB1gDLijTxqf-UBOJ5EcMKo2N3lqgrRtcg9z_T66wSgcdSGzYmTSmNda6IUzVETpcGOao5kLYQQt87wM7Sn6KWNuReBoH_5PZVOAJKiC58Vo'
  },
  {
    id: 'h3',
    name: 'Dr. Elena Rodriguez',
    role: 'HOD, EEE',
    department: 'EEE',
    type: 'HOD',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA73z-tJbz3tsvUaJ6wPZge-q-Lk9meN8UlNGQ6Jm4mHofGlBPn6IOT9Nsfyu3WLwXzAniCCW4NZKGW0lzuP3h-VjF9icuSt3sN9Js__u_DI-UulK1j18xWb03yfsj5NgBzfGyKYiIpkclUKfAD43ATc20V-TRLAy9XOHpPQ2ygHDVL2z8ZXFqiKbjy6iCLHK783ZUbG8oEyutm21Ggq45FoXvSmXL01EQ6xf4Ht6v_mmxBaAcKGiAJHmChzb-nRjxou80GgC2P414'
  },
  {
    id: 'h4',
    name: 'Dr. Marcus Thorne',
    role: 'HOD, MECH',
    department: 'Mechanical',
    type: 'HOD',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBBLn5cT5-DxViN3Ad18aYj5AOEr9DzBWcTK4n5cvPNWWymiRpl7ZKyJ5AUhLsv_2qnaqtU0O1bd0P1n2ARUm0XHRGtYNPY_Byp1Y2Ku_-e07Nc7UogddEGEosELX2wBEa1ozQl3hrY4mqn9dedW8Tk7R_A-dzGQt2kLa2awTdy0Agd3Z5idMSyxPceBd9EnzSSPzfnjkIsdJswKYxep5zsYrS3xigslyq1--89Ar22gYXXnRydzaSY_cvaf8HEqAbzub6BNmj6ZOc'
  },
  {
    id: 's1',
    name: 'Anya Sharma',
    role: 'Tech Lead',
    type: 'Student',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBozcf47gS2zcA2WufvaeyyUP6AOhkg1xQrx1oTfrq3VGre2e7keDqcMgHjsABlDMZZ4dJWlClYUn1d6DWheA81GucSgToLNLf3GBgDljtFrm8MvWFmT0bQSwXMNSyRu-otQJtj3JrVv093rdo-rn8qzzSDwc0K1nHfn-ebj3uBadpFpH6Fwx7DWzqb8K8GU55cS9nbvbBXE3fxvSIq6GrC_FG5RXkL6t1xeJXt92Ch7yHAxtlWp5v5O9RbeDGJYOItheaIr7I5i0M'
  },
  {
    id: 's2',
    name: 'Ryan Gosling',
    role: 'Event Coordinator',
    type: 'Student',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBhxL6ePUAC_0lNCdItBvqVNubjljuxFgzxZ9IPj9XX__JNKaPjiBZAMe1EaYjCyVqWLs9cFZMUndmSCjVJAMg7RIG7uU8_DoCr2oww7JMZa2Zf0A1vrjledvvV-IjwgCtzMyvpUTrGvOIVVvlAB0biiVFZDksRwesagWvDJDOH-2PgvdmT9FOEjBUXClLuTCmGPh6RDzSNS5j_0YY56wHMMFgnPaQ9yjn_-6Uok-K-e9XTyozuU8e4EDgn1oJDhKBYiieHfPyIG6Y'
  },
  {
    id: 's3',
    name: 'Emma Watson',
    role: 'Volunteer',
    type: 'Student',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbpwDBKFo7p47p88tkWz4BJb1ZYMiRN2YT8Scc2Fx_nddjVtVFaUYcH1eJB7efAdD30dnucCHLDy4MEP4TqRvcQw1ZRA8NlxWfvw0kHSdTZaV8iSHFZF55i3ylxnIeuKI6y4NHdYzlLeqmhKALVb73SLxAl3DxxAPJnwsNX9-rzBKYXEBrBLRvUA-qg7CUAS1gB7jVYdES12uybTIFJ6aFDyEddnDpLc2MvX8HhUpRhYqRM_A-3fGAdWWzO8D65lpWjN6k6kqP3Ys'
  }
];

export const DEV_TEAM = [
  {
    id: 'dev1',
    name: 'Julian Rivera',
    role: 'Frontend Lead',
    tag: 'Interface Specialist',
    color: '#702ae1',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop',
    desc: 'Crafting the immersive visual logic of the kinetic symposium.'
  },
  {
    id: 'dev2',
    name: 'Markus Vogt',
    role: 'Backend Lead',
    tag: 'Systems Architect',
    color: '#0050d4',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop',
    desc: 'Enforcing the core security protocols and real-time data flow.'
  },
  {
    id: 'dev3',
    name: 'Sophia Laine',
    role: 'UI/UX Designer',
    tag: 'Creative Lead',
    color: '#994100',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop',
    desc: 'Defining the emotional narrative through clinical design precision.'
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: 'g1', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKPu3SSHqtNlFgZt5kIxQ7wEBRdeKql9l7PQsOyxgC-lGBZbZYY_1uFACZF24aoI5ZmErE0RhPjFrAl9NmweKIr4BG25sRQeD3AnOizhZft1tUBa2jsx4eP5mT8ZrSyE1tKqqfMckvdOQbsYegixBZchFGnVXRyVkET9IJilPZ-kDXbPC2JLnJTdEkRK6RooYE6OhVj6t1fK-o6oh_sFKiLo9JMa63dYoYjqSInPUju5l8Ajv8zeyySuUWT9Kd1jGOMUA-U0XxhWo', title: 'Tech Expo Arena', category: 'Technical' },
  { id: 'g2', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDuuiTnm1hZf6poUnIi8_cuFesbL3JwTMKRKmGJPNC9UlIy_fxq9mL-UFIYFabUnt2vRwaTXS1HdbYHQvMmoOs3pt9fhACMQuHvI6jnuATDTddUqyftYBiT8buvpektIMgtRxsdzZ65rS5cE1kft8sgTXzkYURqe3KMywa3Jy15ZRk4BHgKuL7hTWggmoUtQn2sH6YUeSaq5evDmgzjgol0MfUfmT1LHm595I3RENHAU6-ELm-XAlcytFKjUf_K_NYGEbYkt7XTWe0', title: 'Collaborative Lab', category: 'Technical' },
  { id: 'g3', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAar4grSD1KALcExVRatmBKlFplGTBFDMapBhtpPR2pRZ5KgDRLMr2mE_rkmXabZAKAIhEozuqgdODOs7awqtMUYAgqZzuL7RI5Q0x1vpzxc_DrgJKSDtdDn3GGRE5S8XDN4sdlA5qPJFD7_2WZevGBY4lX7NFtw4F7tE4JJxI78L2RESz7d1dXHZyP30vW4LeuTt59VhCOB9AXFyhLjllFtChFX4nvEfVGpLIz1Fi9FJmZ9Nu_YrOTxtTFHeFJhq56PxQg0kx6g3I', title: 'Cyber Center', category: 'Archive' },
  { id: 'g4', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuDoW93LJhuwkhmdVYo4P_KAEHiIG8PNa0ml8H2HR9kZZ-wm-eem3oP_79o0y8MW0sMgbfZORw0qDPtCgWkyGZVMoJzTJeNzcZXx6QwQbiQMr6DxSP_0N75tWTn3mHqr7Vu7d-vMPT8qCXfyD1PGzMiamyHq1eQJ784rqdXCtFDTVPj_P6mSlwWbPjqHbQEX25pJU1s1rszP68LgqtaJySG5TJDPacYsWzRCQNTzb8m777Q6fL3Y9BJJPquQOuZ297TyVHX0UOZ2U', title: 'Robotics Workshop', category: 'Archive' },
];

export const SCHEDULE_DATA: Event[] = [
  // CSE
  {
    id: 'cse-1',
    title: 'Code Conquest',
    department: 'CSE',
    type: 'Competition',
    time: '10:00 AM',
    duration: '3 Hours',
    venue: 'Lab Block B-102',
    description: 'Competitive programming challenge for the brightest minds.',
    day: 5,
    image: 'https://picsum.photos/seed/code1/800/600'
  },
  {
    id: 'cse-2',
    title: 'Debug Duel',
    department: 'CSE',
    type: 'Technical',
    time: '01:00 PM',
    duration: '2 Hours',
    venue: 'Lab Block B-103',
    description: 'Find the bugs in complex systems before time runs out.',
    day: 5,
    image: 'https://picsum.photos/seed/code2/800/600'
  },
  {
    id: 'cse-3',
    title: 'Web Weaver',
    department: 'CSE',
    type: 'Competition',
    time: '03:00 PM',
    duration: '2 Hours',
    venue: 'Lab Block B-104',
    description: 'Build the most innovative web solution for a modern problem.',
    day: 6,
    image: 'https://picsum.photos/seed/code3/800/600'
  },
  // CSD
  {
    id: 'csd-1',
    title: 'Creative UI',
    department: 'CSD',
    type: 'Competition',
    time: '11:00 AM',
    duration: '3 Hours',
    venue: 'Design Studio',
    description: 'Design a user interface that is both aesthetic and functional.',
    day: 6,
    image: 'https://picsum.photos/seed/design1/800/600'
  },
  {
    id: 'csd-2',
    title: 'Visual Identity',
    department: 'CSD',
    type: 'Technical',
    time: '02:00 PM',
    duration: '2 Hours',
    venue: 'Creative Lab',
    description: 'Create a unique brand identity for a tech startup.',
    day: 7,
    image: 'https://picsum.photos/seed/design2/800/600'
  },
  {
    id: 'csd-3',
    title: 'Experience Flow',
    department: 'CSD',
    type: 'Workshop',
    time: '04:00 PM',
    duration: '2 Hours',
    venue: 'Interaction Zone',
    description: 'Master the art of UX flow mapping and prototyping.',
    day: 7,
    image: 'https://picsum.photos/seed/design3/800/600'
  },
  // AIML
  {
    id: 'aiml-1',
    title: 'Neural Nexus',
    department: 'AIML',
    type: 'Competition',
    time: '09:00 AM',
    duration: '4 Hours',
    venue: 'AI Lab',
    description: 'Train the most accurate neural network for a dataset.',
    day: 8,
    image: 'https://picsum.photos/seed/ai1/800/600'
  },
  {
    id: 'aiml-2',
    title: 'Visionary Models',
    department: 'AIML',
    type: 'Technical',
    time: '01:00 PM',
    duration: '2 Hours',
    venue: 'Research Cell',
    description: 'Explore state-of-the-art computer vision models.',
    day: 8,
    image: 'https://picsum.photos/seed/ai2/800/600'
  },
  {
    id: 'aiml-3',
    title: 'Logic Leaps',
    department: 'AIML',
    type: 'Workshop',
    time: '03:00 PM',
    duration: '2 Hours',
    venue: 'Seminar Hall',
    description: 'A deep dive into fuzzy logic and decision systems.',
    day: 5,
    image: 'https://picsum.photos/seed/ai3/800/600'
  },
  // EEE
  {
    id: 'eee-1',
    title: 'Power Path',
    department: 'EEE',
    type: 'Competition',
    time: '10:00 AM',
    duration: '3 Hours',
    venue: 'Power Lab',
    description: 'Optimize power distribution for a micro-city.',
    day: 5,
    image: 'https://picsum.photos/seed/eee1/800/600'
  },
  {
    id: 'eee-2',
    title: 'Spark Solutions',
    department: 'EEE',
    type: 'Technical',
    time: '01:00 PM',
    duration: '2 Hours',
    venue: 'Electrical Cell',
    description: 'Innovative electrical solutions for everyday hacks.',
    day: 6,
    image: 'https://picsum.photos/seed/eee2/800/600'
  },
  {
    id: 'eee-3',
    title: 'Flux Finder',
    department: 'EEE',
    type: 'Workshop',
    time: '03:00 PM',
    duration: '2 Hours',
    venue: 'Voltage Zone',
    description: 'Advanced magnetic flux measurements and sensors.',
    day: 7,
    image: 'https://picsum.photos/seed/eee3/800/600'
  },
  // EC
  {
    id: 'ec-1',
    title: 'Signal Surge',
    department: 'EC',
    type: 'Competition',
    time: '11:00 AM',
    duration: '3 Hours',
    venue: 'Comms Lab',
    description: 'Maximize signal-to-noise ratio in a noisy world.',
    day: 8,
    image: 'https://picsum.photos/seed/ec1/800/600'
  },
  {
    id: 'ec-2',
    title: 'Radar Run',
    department: 'EC',
    type: 'Technical',
    time: '02:00 PM',
    duration: '2 Hours',
    venue: 'Signal Zone',
    description: 'Analyze real-time radar data for object detection.',
    day: 5,
    image: 'https://picsum.photos/seed/ec2/800/600'
  },
  {
    id: 'ec-3',
    title: 'Modulation Master',
    department: 'EC',
    type: 'Workshop',
    time: '04:00 PM',
    duration: '2 Hours',
    venue: 'Electronics Lab',
    description: 'Expert session on high-order QAM modulations.',
    day: 6,
    image: 'https://picsum.photos/seed/ec3/800/600'
  },
  // Mechanical
  {
    id: 'mech-1',
    title: 'Torque Titan',
    department: 'Mechanical',
    type: 'Competition',
    time: '09:00 AM',
    duration: '4 Hours',
    venue: 'Mech Yard',
    description: 'Build the most efficient gear transmission system.',
    day: 7,
    image: 'https://picsum.photos/seed/mech1/800/600'
  },
  {
    id: 'mech-2',
    title: 'Dynamic Design',
    department: 'Mechanical',
    type: 'Technical',
    time: '01:00 PM',
    duration: '2 Hours',
    venue: 'CAD Lab',
    description: 'Stress analysis and optimization of engine parts.',
    day: 8,
    image: 'https://picsum.photos/seed/mech2/800/600'
  },
  {
    id: 'mech-3',
    title: 'Kinetic Kingdom',
    department: 'Mechanical',
    type: 'Workshop',
    time: '03:00 PM',
    duration: '2 Hours',
    venue: 'Automation Center',
    description: 'Hands-on with industrial robotic manipulators.',
    day: 5,
    image: 'https://picsum.photos/seed/mech3/800/600'
  },
  // Civil
  {
    id: 'civil-1',
    title: 'Sky Pillar',
    department: 'Civil',
    type: 'Competition',
    time: '10:00 AM',
    duration: '3 Hours',
    venue: 'Civil Yard',
    description: 'Construct a load-bearing structure with minimal weight.',
    day: 6,
    image: 'https://picsum.photos/seed/civil1/800/600'
  },
  {
    id: 'civil-2',
    title: 'Urban Planner',
    department: 'Civil',
    type: 'Technical',
    time: '01:00 PM',
    duration: '2 Hours',
    venue: 'Planning Studio',
    description: 'Design an efficient drainage and road map for a locality.',
    day: 7,
    image: 'https://picsum.photos/seed/civil2/800/600'
  },
  {
    id: 'civil-3',
    title: 'Foundation Flow',
    department: 'Civil',
    type: 'Workshop',
    time: '03:00 PM',
    duration: '2 Hours',
    venue: 'Material Lab',
    description: 'Special session on self-compacting concrete tech.',
    day: 8,
    image: 'https://picsum.photos/seed/civil3/800/600'
  },
  // Basic Science
  {
    id: 'science-1',
    title: 'Atomic Art',
    department: 'BasicScience',
    type: 'Competition',
    time: '11:00 AM',
    duration: '3 Hours',
    venue: 'Science Hall',
    description: 'Visualize molecular structures in artistic ways.',
    day: 5,
    image: 'https://picsum.photos/seed/sci1/800/600'
  },
  {
    id: 'science-2',
    title: 'Quantum Quest',
    department: 'BasicScience',
    type: 'Technical',
    time: '02:00 PM',
    duration: '2 Hours',
    venue: 'Physics Lab',
    description: 'Explore the foundations of quantum information theory.',
    day: 6,
    image: 'https://picsum.photos/seed/sci2/800/600'
  },
  {
    id: 'science-3',
    title: 'Infinite Insight',
    department: 'BasicScience',
    type: 'Workshop',
    time: '04:00 PM',
    duration: '2 Hours',
    venue: 'Math Zone',
    description: 'A masterclass on topological data analysis.',
    day: 7,
    image: 'https://picsum.photos/seed/sci3/800/600'
  },
  // Grand Finales - Day 3 (Now 8)
  {
    id: 'finale-1',
    title: 'The Great Symposium',
    department: 'Civil',
    type: 'Competition',
    time: '10:00 AM',
    duration: '4 Hours',
    venue: 'Convocation Hall',
    description: 'Final presentation of research papers and revolutionary ideas.',
    day: 8,
    image: 'https://picsum.photos/seed/final1/800/600'
  },
  {
    id: 'finale-2',
    title: 'Cyber Showdown',
    department: 'CSE',
    type: 'Competition',
    time: '02:00 PM',
    duration: '3 Hours',
    venue: 'Main Arena',
    description: 'The top 10 hackathon teams battle it out in a final live pitch.',
    day: 8,
    image: 'https://picsum.photos/seed/final2/800/600'
  },
  {
    id: 'finale-3',
    title: 'Kinetic Gala',
    department: 'BasicScience',
    type: 'Workshop',
    time: '06:00 PM',
    duration: '4 Hours',
    venue: 'Open Air Theatre',
    description: 'Closing ceremony with awards, cultural fusion, and light shows.',
    day: 8,
    image: 'https://picsum.photos/seed/final3/800/600'
  },
];
