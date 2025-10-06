import React from 'react';
import { IonCard, IonCardContent, IonGrid, IonRow, IonCol, IonText } from '@ionic/react';
import type { ProfileStat } from '../../types/profile';

type Props = {
  stats: ProfileStat[];
};

const ProfileStats: React.FC<Props> = ({ stats }) => {
  return (
    <IonCard className="bg-slate-800/50 border border-slate-700 rounded-2xl shadow-xl">
      <IonCardContent>
        <IonGrid>
          <IonRow className="ion-justify-content-center ion-align-items-center text-center">
            {stats.map((s) => (
              <IonCol size="4" key={s.label}>
                <IonText color="light">
                  <p className="text-2xl font-bold">{s.value}</p>
                </IonText>
                <IonText color="medium">
                  <p className="text-xs uppercase tracking-wider">{s.label}</p>
                </IonText>
              </IonCol>
            ))}
          </IonRow>
        </IonGrid>
      </IonCardContent>
    </IonCard>
  );
};

export default ProfileStats;


