export type ProfileStat = {
  label: string;
  value: number | string;
};

export type ProfileSkill = {
  title: string;
  iconPath: string; // SVG path data
};

export type ProfileAchievement = {
  title: string;
  description: string;
  color: string; // background color placeholder
  emoji: string; // local emoji as visual instead of remote image
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  description: string;
};

export type Education = {
  institution: string;
  title: string;
  date: string;
};

export type Project = {
  title: string;
  description: string;
  technologies: string[];
  link?: string;
  repo?: string;
};

export type ProfileData = {
  fullName: string;
  level: string;
  role: string;
  initials: string;
  summary: string;
  stats: ProfileStat[];
  skills: ProfileSkill[];
  achievements: ProfileAchievement[];
  experience: Experience[];
  education: Education[];
  projects: Project[];
};


