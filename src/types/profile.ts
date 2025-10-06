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
  unlocked: boolean;
  unlockCondition?: string;
  imageKeyword: string;
  data?: Record<string, any>;
};

export type TimelineEvent = {
  type: 'work' | 'education';
  title: string;
  subtitle: string;
  date: string;
  description: string;
};

export type ContactInfo = {
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  location: string;
};

export type ProfileData = {
  fullName: string;
  level: string;
  role: string;
  initials: string;
  bio: string;
  contact: ContactInfo;
  stats: ProfileStat[];
  skills: ProfileSkill[];
  achievements: ProfileAchievement[];
  timeline: TimelineEvent[];
};
