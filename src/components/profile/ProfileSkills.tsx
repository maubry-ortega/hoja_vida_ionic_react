import React from 'react';
import type { ProfileSkill } from '../../types/profile';

type Props = {
  skills: ProfileSkill[];
  title?: string;
};

const ProfileSkills: React.FC<Props> = ({ skills, title = 'Habilidades' }) => {
  return (
    <div>
      <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">{title}</h3>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
        {skills.map((sk) => (
          <div key={sk.title} className="flex flex-1 gap-3 rounded-lg border border-[#3b4b54] bg-[#1c2327] p-4 items-center">
            <div className="text-white">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
                <path d={sk.iconPath}></path>
              </svg>
            </div>
            <h2 className="text-white text-base font-bold leading-tight">{sk.title}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProfileSkills;


