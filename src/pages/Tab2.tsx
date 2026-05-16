import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { useProfile } from '../hooks/useProfile';
import ProfileTimeline from '../components/profile/ProfileTimeline';
import './Tab2.css';

const Tab2: React.FC = () => {
  const profile = useProfile();

  const expItems = profile.experience.map(e => ({
    title: e.role,
    subtitle: e.company,
    date: e.period,
    description: e.description
  }));

  const eduItems = profile.education.map(e => ({
    title: e.title,
    subtitle: e.institution,
    date: e.date
  }));

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Exp & Edu</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Experiencia y Educación</IonTitle>
          </IonToolbar>
        </IonHeader>
        <div className="bg-[#111618] min-h-screen pt-4 pb-8" style={{ fontFamily: 'ui-sans-serif, system-ui, sans-serif' }}>
          <ProfileTimeline title="Experiencia Laboral" items={expItems} />
          <ProfileTimeline title="Educación" items={eduItems} />
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Tab2;
