import { useMemo } from 'react';
import type { ProfileData } from '../types/profile';

export function useProfile(): ProfileData {
  return useMemo<ProfileData>(() => ({
    fullName: 'Maubry Yadid Ortega Sánchez',
    level: 'Desarrollador FullStack',
    role: 'Orito, Putumayo',
    initials: 'MO',
    summary: 'Desarrollador FullStack con experiencia en el diseño y desarrollo de soluciones web y móviles integrales. Enfocado en la resolución de problemas mediante software, con una alta capacidad de aprendizaje autodidacta y gran interés por todo el ciclo de vida del desarrollo.',
    stats: [
      { label: 'Proyectos', value: '3+' },
      { label: 'Logros', value: 10 },
      { label: 'Tecnologías', value: 15 },
    ],
    skills: [
      {
        title: 'React & TypeScript',
        iconPath:
          'M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z',
      },
      {
        title: 'Python (Django/Flask)',
        iconPath:
          'M128,24C74.17,24,32,48.6,32,80v96c0,31.4,42.17,56,96,56s96-24.6,96-56V80C224,48.6,181.83,24,128,24Zm80,104c0,9.62-7.88,19.43-21.61,26.92C170.93,163.35,150.19,168,128,168s-42.93-4.65-58.39-13.08C55.88,147.43,48,137.62,48,128V111.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64ZM69.61,53.08C85.07,44.65,105.81,40,128,40s42.93,4.65,58.39,13.08C200.12,60.57,208,70.38,208,80s-7.88,19.43-21.61,26.92C170.93,115.35,150.19,120,128,120s-42.93-4.65-58.39-13.08C55.88,99.43,48,89.62,48,80S55.88,60.57,69.61,53.08ZM186.39,202.92C170.93,211.35,150.19,216,128,216s-42.93-4.65-58.39-13.08C55.88,195.43,48,185.62,48,176V159.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64V176C208,185.62,200.12,195.43,186.39,202.92Z',
      },
      {
        title: 'Flutter & Dart',
        iconPath:
          'M162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z',
      },
      {
        title: 'Bases de Datos (SQL/NoSQL)',
        iconPath:
          'M248,120H183.42a56,56,0,0,0-110.84,0H8a8,8,0,0,0,0,16H72.58a56,56,0,0,0,110.84,0H248a8,8,0,0,0,0-16ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z',
      },
    ],
    experience: [
      {
        company: 'SENA',
        role: 'Monitor Fábrica de Software',
        period: 'Abr 2024 – Dic 2024',
        description: 'Desarrollador FullStack. Desarrollé documentación técnica, colaboré en equipo bajo metodología SCRUM y gestioné soporte técnico.',
      },
    ],
    education: [
      {
        institution: 'SENA',
        title: 'Técnico en Programación de Software',
        date: '2024',
      },
      {
        institution: 'Inst Educativa San Jose de Orito',
        title: 'Bachiller Académico',
        date: 'Dic 2023',
      },
      {
        institution: 'Plataforma Udemy / Certiprof',
        title: 'Certificados en TypeScript y Scrum Foundation',
        date: '2025',
      },
    ],
    projects: [
      {
        title: 'Ampiu Yell',
        description: 'Aplicación web informativa (React/Django) con despliegue en Netlify.',
        technologies: ['React', 'Django', 'TypeScript'],
        link: 'https://glistening-druid-395662.netlify.app/',
      },
      {
        title: 'Pokémon App',
        description: 'App móvil híbrida (Ionic React) que consume la PokéAPI.',
        technologies: ['Ionic', 'React', 'Capacitor'],
        repo: 'https://github.com/maubry-ortega/app_mobile_tap_ionic_pokemon',
      },
      {
        title: 'Movie App',
        description: 'Gestión de películas (Python Flask) con MongoDB.',
        technologies: ['Python', 'Flask', 'MongoDB'],
        link: 'https://flask-peliculas-odm-mongo.onrender.com/',
      },
    ],
    achievements: [
      {
        title: 'Monitor de Software',
        description: 'Reconocido como monitor destacado en el SENA.',
        color: '#2a3237',
        emoji: '🏆',
      },
    ],
  }), []);
}


