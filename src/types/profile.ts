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

export type ProfileData = {
  fullName: string;
  level: string;
  role: string;
  initials: string;
  stats: ProfileStat[];
  skills: ProfileSkill[];
  achievements: ProfileAchievement[];
};


