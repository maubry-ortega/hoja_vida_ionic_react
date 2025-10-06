import React from 'react';
import { IonModal, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon, IonText, IonChip } from '@ionic/react';
import { close, lockClosed, statsChart } from 'ionicons/icons';
import { ProfileAchievement } from '../../types/profile';

/**
 * Props for the AchievementDetailModal component.
 */
interface AchievementDetailModalProps {
  /**
   * The achievement object to display. Can be null if no achievement is selected.
   */
  achievement: ProfileAchievement | null;
  /**
   * Callback function to be invoked when the modal is dismissed.
   */
  onDidDismiss: () => void;
}

/**
 * A modal component to display detailed information about a specific achievement.
 * It shows a dynamic image, the achievement's title, description, and relevant stats.
 * It also visually distinguishes between locked and unlocked states.
 */
const AchievementDetailModal: React.FC<AchievementDetailModalProps> = ({ achievement, onDidDismiss }) => {
  if (!achievement) return null;

  const imageUrl = `https://source.unsplash.com/400x400/?${achievement.imageKeyword}`;

  const renderStats = () => {
    if (!achievement.unlocked || !achievement.data) return null;

    return (
      <div className="mt-6 w-full text-left">
        <h3 className="font-bold text-white mb-3 flex items-center"><IonIcon icon={statsChart} className="mr-2"/> Estadísticas del Logro</h3>
        <div className="bg-slate-700/50 rounded-lg p-3 space-y-2">
          {Object.entries(achievement.data).map(([key, value]) => {
            if (key === 'languages') {
              return (
                <div key={key}>
                  <p className="text-slate-400 text-sm">Lenguajes detectados:</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {(value as string[]).map(lang => <IonChip key={lang} outline>{lang}</IonChip>)}
                  </div>
                </div>
              )
            }
            return (
              <div key={key} className="flex justify-between items-center">
                <p className="text-slate-400 text-sm capitalize">{key.replace(/([A-Z])/g, ' $1')}:</p>
                <p className="text-white font-bold">{value.toString()}</p>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <IonModal isOpen={true} onDidDismiss={onDidDismiss} initialBreakpoint={0.75} breakpoints={[0, 0.5, 0.75]}>
      <IonHeader>
        <IonToolbar>
          <IonTitle className="font-bold">{achievement.title}</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={onDidDismiss}>
              <IonIcon slot="icon-only" icon={close} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding page-background">
        <div className="flex flex-col items-center text-center gap-4">
          <div
            className="w-full h-48 rounded-2xl bg-cover bg-center shadow-inner relative"
            style={{ backgroundImage: `url(${imageUrl})` }}
          >
            {!achievement.unlocked && (
              <div className="absolute inset-0 bg-black/70 flex items-center justify-center rounded-2xl">
                <IonIcon icon={lockClosed} className="text-slate-300 text-6xl" />
              </div>
            )}
          </div>

          <div className="mt-2 w-full">
            <h1 className="text-2xl font-bold text-white">{achievement.title}</h1>
            <IonText color={achievement.unlocked ? "medium" : "warning"}>
              <p className="text-sm mt-2">
                {achievement.unlocked ? achievement.description : `Requisito: ${achievement.unlockCondition}`}
              </p>
            </IonText>
          </div>

          {renderStats()}
        </div>
      </IonContent>
    </IonModal>
  );
};

export default AchievementDetailModal;
