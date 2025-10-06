import React from 'react';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonGrid, IonRow, IonCol, IonItem, IonIcon, IonLabel } from '@ionic/react';
import type { ProfileSkill } from '../../types/profile';
import { codeSlash } from 'ionicons/icons';

type Props = {
  skills: ProfileSkill[];
  title?: string;
};

const ProfileSkills: React.FC<Props> = ({ skills, title = 'Habilidades' }) => {
  return (
    <IonCard className="bg-slate-800/50 border border-slate-700 rounded-2xl shadow-xl mt-4">
      <IonCardHeader className="ion-padding-horizontal">
        <IonCardTitle className="text-white font-bold flex items-center">
          <IonIcon icon={codeSlash} className="mr-2 text-blue-400" />
          {title}
        </IonCardTitle>
      </IonCardHeader>
      <IonCardContent>
        <IonGrid>
          <IonRow>
            {skills.map((sk) => (
              <IonCol size="12" size-md="6" key={sk.title}>
                <IonItem lines="none" className="bg-slate-700/50 rounded-lg mb-2">
                  <div className="p-2 bg-slate-600/50 rounded-md mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256" className="text-slate-300">
                      <path d={sk.iconPath}></path>
                    </svg>
                  </div>
                  <IonLabel className="text-white font-semibold">{sk.title}</IonLabel>
                </IonItem>
              </IonCol>
            ))}
          </IonRow>
        </IonGrid>
      </IonCardContent>
    </IonCard>
  );
};

export default ProfileSkills;


