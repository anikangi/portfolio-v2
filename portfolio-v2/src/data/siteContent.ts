import type { SiteContent } from '../types/content';

export const siteContent: SiteContent = {
  nav: [
    { label: 'Experience', href: '/#experience' },
    { label: 'Projects', href: '/#projects' },
    { label: 'About', href: '/#about' },
    { label: 'Contact', href: '/#contact' },
    { label: 'Resume', href: '', isButton: true },
  ],
  resumeUrl: 'https://drive.google.com/file/d/YOUR_RESUME_ID/view',
  landing: {
    greeting: "Hi, I'm Anika.",
    oneLiner: "I find meaning in demystifying complexity and automating the ordinary, empowering humans to imagine bigger.",
  },
  experience: [
    {
      title: 'Software Engineer',
      company: 'Samsara',
      startDate: '2024',
      endDate: 'Present',
      description: 'Current role as Software Engineer',
    },
    {
      title: 'Software Engineer Intern',
      company: 'Samsara',
      startDate: '2023',
      endDate: '2024',
      description: 'Prior internship role',
    },
    {
      title: 'Instructional Aide',
      company: 'University of Michigan - Data Structures & Algorithms',
      startDate: '2023',
      endDate: '2024',
      description: 'Teaching assistant for DSA course',
    },
    {
      title: 'Peer Mentor',
      company: 'University of Michigan - Data Structures & Algorithms',
      startDate: '2022',
      endDate: '2023',
      description: 'Peer mentoring for DSA students',
    },
    {
      title: 'Multiple Roles',
      company: 'Atlas Digital Consulting Club',
      startDate: '2022',
      endDate: '2024',
      description: 'Multi-role progression in consulting club',
    },
    {
      title: 'Software Engineer Intern',
      company: 'Auxano Technology Consultants',
      startDate: '2022',
      endDate: '2022',
      description: 'Software engineering internship',
    },
  ],
  projects: [
    {
      title: 'anikangi.github.io',
      description: 'Personal portfolio website',
      oneLiner: '',
    },
    {
      title: 'User-level Thread Library',
      description: 'Custom thread library implementation',
      oneLiner: '',
    },
    {
      title: 'Static Router',
      description: 'Static routing implementation',
      oneLiner: '',
    },
  ],
  about: {
    intro: 'I\'m Anika, a software engineer based in [Location]. I\'m passionate about building systems that make complex problems accessible and automating workflows that free up time for creative thinking.',
    quote: 'Challenge is a vector. It needs magnitude and direction.',
    philosophy: [
      'I believe that the best solutions come from understanding problems deeply before jumping to solutions. Every challenge has both a scale (magnitude) and a purpose (direction), and both must be considered to create meaningful impact.',
      'My approach to engineering is rooted in clarity and empathy—making complex systems understandable and building tools that empower people rather than constrain them.',
    ],
    interests: [
      'Electric guitar',
      'Writing',
      'Movement',
      'Exploring new technologies',
    ],
  },
  contact: {
    tagline: "Let's imagine together",
    email: 'anika.angi@gmail.com',
    links: {
      github: 'https://github.com/anikangi',
      linkedin: 'https://linkedin.com/in/anika-angi',
      instagram: 'https://instagram.com/anika_angi',
    },
  },
};
