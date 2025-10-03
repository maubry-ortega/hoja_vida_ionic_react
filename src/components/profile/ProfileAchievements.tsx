import React from 'react';
import type { ProfileAchievement } from '../../types/profile';

type Props = {
  achievements: ProfileAchievement[];
  title?: string;
};

const ProfileAchievements: React.FC<Props> = ({ achievements, title = 'Logros' }) => {
  return (
    <div>
      <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">{title}</h3>
      <div className="flex overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex items-stretch p-4 gap-3">
          {achievements.map((a) => (
            <div key={a.title} className="flex h-full flex-1 flex-col gap-4 rounded-lg min-w-40">
              <div
                className="w-full aspect-square rounded-lg flex items-center justify-center text-4xl"
                style={{ backgroundColor: a.color }}
              >
                <span aria-hidden>{a.emoji}</span>
              </div>
              <div>
                <p className="text-white text-base font-medium leading-normal">{a.title}</p>
                <p className="text-[#9db0b9] text-sm leading-normal">{a.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileAchievements;


