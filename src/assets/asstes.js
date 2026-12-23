import { FaCode, FaDesktop, FaMicrochip, FaMobile, FaReact, FaSchool } from 'react-icons/fa6'
import { FaProjectDiagram } from 'react-icons/fa'

import img1 from './img1.png'
import image2 from './image2.png'
import image3 from './image3.png'
import image4 from './image4.png'

export const assets = {
    profileImg: '/self.png',
}

export const navMenu = ['Home', 'Work', 'Skills', 'About', 'Contact']

export const skillsData = [
    {
        icon: FaMicrochip,
        title: 'Backend',
        technologies: ['Node.js, JavaScript', 'Rest API', 'SQl']
    },
    {
        icon: FaReact,
        title: 'Frontend',
        technologies: ['React', 'Html', 'Css', 'Tailwindcss']
    },
    {
        icon: FaDesktop,
        title: 'Web',
        technologies: ['Web Server']
    },
    {
        icon: FaCode,
        title: 'DevOps',
        technologies: ['Git', '&', 'Github']
    },
    {
        icon: FaMobile,
        title: 'Mobile',
        technologies: ['React Native', 'Java']
    },
]

export const projectData = [
    {
        title: 'Rising Bharat Trust',
        description: 'Rising Bharat Trust is a non-profit organization committed to serving society through Education, Empowerment, Swarojgaar, Health, Skill Development, and Social Welfare.',
        image: img1,
        tech: ['Html', 'Css', 'JavaScript', 'React', 'Tailwindcss']
    },
    {
        title: 'Dr. Vishwajeet. Portfolio',
        description: 'Dr. Vishwajeet is a researcher at IIT Roorkee specializing in sustainable energy and environmental technologies. His work focuses on waste-to-energy, biofuels, green hydrogen, biomass conversion, and renewable energy solutions.',
        image: image2,
        tech: ['Html', 'Css', 'JavaScript', 'React', 'Tailwindcss']
    },
    {
        title: 'TaskFlow. Dashboard',
        description: 'TaskFlow is a clean and intuitive task management dashboard built to help users organize daily workflows and boost productivity. It features real-time task tracking across Pending, In Progress, and Completed stages, complete with priority tagging, due dates, instant search, and multi-criteria filtering.',
        image: image3,
        tech: ['React', 'Css']
    },
    {
        title: 'Coder_by_H',
        description: 'Welcome to Coder by H, your gateway to knowledge and skill development. We are dedicated to providing high-quality, accessible education learners of all ages and backgrounds.',
        image: image4,
        tech: ['Html', 'Css', 'JavaScript']
    }
]

export const profileData = [
    {
        icon: FaCode,
        title: 'Language',
        technologies: ['Html', 'Css', 'JavaScript', 'React', 'Tailwindcss', 'SQL']
    },
    {
        icon: FaSchool,
        title: 'Education',
        technologies: ['MCA in Compuer Science']
    },
    {
        icon: FaProjectDiagram,
        title: 'Projects',
        technologies: ['Built more than 5+']
    },
]
