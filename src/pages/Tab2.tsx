import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import './Tab2.css';
import { useProfile } from '../hooks/useProfile';
import Timeline from '../components/timeline/Timeline';

const Tab2: React.FC = () => {
  const { timeline } = useProfile();

  return (
    <IonPage>
      <IonHeader translucent={true} className="ion-no-border">
        <IonToolbar>
          <IonTitle className="text-white font-bold">Experiencia</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="page-background">
        <div className="ion-padding">
          <Timeline events={timeline} />
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Tab2;
