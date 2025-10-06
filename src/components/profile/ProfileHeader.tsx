import React from 'react';

type Props = {
  fullName: string;
  level: string;
  role: string;
};

const ProfileHeader: React.FC<Props> = ({ fullName, level, role }) => {
  return (
    <div className="flex p-4 pt-8">
      <div className="flex w-full flex-col gap-4 items-center">
        <div className="flex gap-4 flex-col items-center">
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full min-h-32 w-32 border-4 border-slate-700 shadow-lg"
            style={{
              backgroundImage: 'url("/img/perfil.jpeg")',
            }}
          />
          <div className="flex flex-col items-center justify-center">
            <p className="text-white text-2xl font-bold leading-tight tracking-tight text-center">{fullName}</p>
            <p className="text-slate-300 text-base leading-normal text-center">{level}</p>
            <p className="text-slate-400 text-sm leading-normal text-center">{role}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;


