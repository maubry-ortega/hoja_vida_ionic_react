import React, { useState } from 'react';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonIcon } from '@ionic/react';
import type { ProfileAchievement } from '../../types/profile';
import { trophy, lockClosed } from 'ionicons/icons';
import AchievementDetailModal from './AchievementDetailModal';

type Props = {
  achievements: ProfileAchievement[];
  title?: string;
};

const ProfileAchievements: React.FC<Props> = ({ achievements, title = 'Logros' }) => {
  const [selectedAchievement, setSelectedAchievement] = useState<ProfileAchievement | null>(null);

  return (
    <>
      <IonCard className="bg-slate-800/50 border border-slate-700 rounded-2xl shadow-xl mt-4">
        <IonCardHeader className="ion-padding-horizontal">
          <IonCardTitle className="text-white font-bold flex items-center">
            <IonIcon icon={trophy} className="mr-2 text-yellow-400" />
            {title}
          </IonCardTitle>
        </IonCardHeader>
        <IonCardContent className="ion-no-padding">
          <div className="flex overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden p-4 pt-0">
            <div className="flex items-stretch gap-3">
              {achievements.map((a) => (
                <button 
                  key={a.title} 
                  onClick={() => setSelectedAchievement(a)}
                  className={`flex flex-col text-left gap-3 rounded-lg bg-slate-700/50 p-3 w-40 flex-shrink-0 transition-all duration-300 ${!a.unlocked && 'filter grayscale opacity-60'}`}>
                  <div
                    className="w-full aspect-square rounded-lg flex items-center justify-center text-4xl shadow-inner relative"
                    style={{ backgroundColor: a.unlocked ? a.color : '#475569' }}
                  >
                    {a.unlocked ? (
                      <span aria-hidden>{a.emoji}</span>
                    ) : (
                      <IonIcon icon={lockClosed} className="text-slate-300" />
                    )}
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold leading-normal truncate">{a.title}</p>
                    <p className="text-slate-400 text-xs leading-normal">
                      {a.unlocked ? a.description : a.unlockCondition}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </IonCardContent>
      </IonCard>

      <AchievementDetailModal 
        achievement={selectedAchievement}
        onDidDismiss={() => setSelectedAchievement(null)}
      />
    </>
  );
};

export default ProfileAchievements;


