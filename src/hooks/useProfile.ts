import { useMemo } from 'react';
import type { ProfileData } from '../types/profile';

export function useProfile(): ProfileData {
  return useMemo<ProfileData>(() => ({
    fullName: 'Maubry Yadid Ortega Sanchez',
    level: 'Nivel 3',
    role: 'Desarrollo de software',
    initials: 'MO',
    bio: 'Cuento con 1 año y medio de experiencia en el aprendizaje y desarrollo de software, trabajando en proyectos personales de backend, frontend y mobile. Manejo lenguajes como Python, JavaScript, TypeScript, Dart y Rust, además de frameworks como Node.js, Django, Flask, React.js y Flutter. Con capacidad para estructurar proyectos, documentar procesos y aplicar buenas prácticas de programación. También tengo conocimientos en bases de datos relacionales y no relacionales, así como en fundamentos de redes y diseño visual aplicado al software. Soy apasionado por la tecnología, con un enfoque en la innovación y la mejora continua, siempre dispuesto a aprender y asumir nuevos desafíos en el desarrollo de software.',
    contact: {
      email: 'ortegamaubry@gmail.com',
      phone: '3125343180',
      linkedin: 'https://n9.cl/rsnme',
      github: 'https://github.com/maubry-ortega',
      location: 'Popayan',
    },
    stats: [
      { label: 'Puntos de Habilidad', value: 0 },
      { label: 'Logros', value: 0 },
      { label: 'Misiones Completadas', value: 0 },
    ],
    skills: [
      {
        title: 'Java',
        iconPath: 'M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z',
      },
      {
        title: 'JavaScript (Angular, React.js, Vue.js)',
        iconPath: 'M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z',
      },
      {
        title: 'Node.js - Express',
        iconPath: 'M128,24C74.17,24,32,48.6,32,80v96c0,31.4,42.17,56,96,56s96-24.6,96-56V80C224,48.6,181.83,24,128,24Zm80,104c0,9.62-7.88,19.43-21.61,26.92C170.93,163.35,150.19,168,128,168s-42.93-4.65-58.39-13.08C55.88,147.43,48,137.62,48,128V111.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64ZM69.61,53.08C85.07,44.65,105.81,40,128,40s42.93,4.65,58.39,13.08C200.12,60.57,208,70.38,208,80s-7.88,19.43-21.61,26.92C170.93,115.35,150.19,120,128,120s-42.93-4.65-58.39-13.08C55.88,99.43,48,89.62,48,80S55.88,60.57,69.61,53.08ZM186.39,202.92C170.93,211.35,150.19,216,128,216s-42.93-4.65-58.39-13.08C55.88,195.43,48,185.62,48,176V159.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64V176C208,185.62,200.12,195.43,186.39,202.92Z',
      },
      {
        title: 'NestJs',
        iconPath: 'M128,24C74.17,24,32,48.6,32,80v96c0,31.4,42.17,56,96,56s96-24.6,96-56V80C224,48.6,181.83,24,128,24Zm80,104c0,9.62-7.88,19.43-21.61,26.92C170.93,163.35,150.19,168,128,168s-42.93-4.65-58.39-13.08C55.88,147.43,48,137.62,48,128V111.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64ZM69.61,53.08C85.07,44.65,105.81,40,128,40s42.93,4.65,58.39,13.08C200.12,60.57,208,70.38,208,80s-7.88,19.43-21.61,26.92C170.93,115.35,150.19,120,128,120s-42.93-4.65-58.39-13.08C55.88,99.43,48,89.62,48,80S55.88,60.57,69.61,53.08ZM186.39,202.92C170.93,211.35,150.19,216,128,216s-42.93-4.65-58.39-13.08C55.88,195.43,48,185.62,48,176V159.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64V176C208,185.62,200.12,195.43,186.39,202.92Z',
      },
      {
        title: 'Programación móvil',
        iconPath: 'M160,40A88.09,88.09,0,0,0,81.29,88.67,64,64,0,1,0,72,216h88a88,88,0,0,0,0-176Zm0,160H72a48,48,0,0,1,0-96c1.1,0,2.2,0,3.29.11A88,88,0,0,0,72,128a8,8,0,0,0,16,0,72,72,0,1,1,72,72Z',
      },
      {
        title: 'Python (Flask, Django)',
        iconPath: 'M248,120H183.42a56,56,0,0,0-110.84,0H8a8,8,0,0,0,0,16H72.58a56,56,0,0,0,110.84,0H248a8,8,0,0,0,0-16ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z',
      },
       {
        title: 'Dart (Flutter)',
        iconPath: 'M248,120H183.42a56,56,0,0,0-110.84,0H8a8,8,0,0,0,0,16H72.58a56,56,0,0,0,110.84,0H248a8,8,0,0,0,0-16ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z',
      },
      {
        title: 'Inglés (Principiante)',
        iconPath: 'M128,24a104,104,0,1,0,104,104A104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Z',
      },
    ],
    achievements: [
      {
        title: 'Proyecto Web Dinámico',
        description:
          'Desarrollo de una plataforma web interactiva con tecnologías modernas.',
        color: '#2a3237',
        emoji: '💻',
        unlocked: true,
      },
      {
        title: 'Aplicación Móvil Innovadora',
        description:
          'Creación de una aplicación móvil para mejorar la experiencia del usuario.',
        color: '#2a3237',
        emoji: '📱',
        unlocked: true,
      },
      {
        title: 'Análisis de Datos Estratégico',
        description:
          'Implementación de soluciones de análisis de datos para optimizar procesos.',
        color: '#2a3237',
        emoji: '📊',
        unlocked: false,
        unlockCondition: 'Completa 3 proyectos de datos.'
      },
    ],
    timeline: [
       {
        type: 'work',
        title: 'Proyectos Personales',
        subtitle: 'Backend, Frontend y Mobile',
        date: '2023 - Presente',
        description: '1 año y medio de experiencia en aprendizaje y desarrollo de software, trabajando en proyectos personales. Manejo de Python, JavaScript, TypeScript, Dart, Rust, Node.js, Django, Flask, React.js y Flutter.'
      },
      {
        type: 'education',
        title: 'Tecnico en programacion de software',
        subtitle: 'Servicio Nacional de Aprendizaje Sena',
        date: '2022 - 2023',
        description: ''
      },
       {
        type: 'education',
        title: 'Tecnico en programacion de software',
        subtitle: 'Servicio Nacional de Aprendizaje Sena',
        date: '2024 - actualidad',
        description: ''
      },
      {
        type: 'education',
        title: 'CURSO TYPESCRIPT – Typescript para principiantes desde 0',
        subtitle: 'Udemy',
        date: '2024',
        description: ''
      }
    ]
  }), []);
}

