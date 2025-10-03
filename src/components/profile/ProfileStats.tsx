import React from 'react';
import type { ProfileStat } from '../../types/profile';

type Props = {
  stats: ProfileStat[];
};

const ProfileStats: React.FC<Props> = ({ stats }) => {
  return (
    <div className="flex flex-wrap gap-3 px-4 py-3">
      {stats.map((s) => (
        <div key={s.label} className="flex min-w-[111px] flex-1 basis-[fit-content] flex-col gap-2 rounded-lg border border-[#3b4b54] p-3 items-center text-center">
          <p className="text-white text-2xl font-bold leading-tight">{s.value}</p>
          <div className="flex items-center gap-2">
            <p className="text-[#9db0b9] text-sm leading-normal">{s.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProfileStats;


