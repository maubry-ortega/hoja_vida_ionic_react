import React from 'react';
import { IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonIcon } from '@ionic/react';
import { personCircleOutline } from 'ionicons/icons';

type Props = {
  bio: string;
};

const ProfileBio: React.FC<Props> = ({ bio }) => {
  return (
    <IonCard className="bg-slate-800/50 border border-slate-700 rounded-2xl shadow-xl mt-4">
      <IonCardHeader>
        <IonCardTitle className="text-white font-bold flex items-center">
            <IonIcon icon={personCircleOutline} className="mr-2 text-blue-400" />
            Perfil
        </IonCardTitle>
      </IonCardHeader>
      <IonCardContent className="text-slate-300">
        {bio}
      </IonCardContent>
    </IonCard>
  );
};

export default ProfileBio;
