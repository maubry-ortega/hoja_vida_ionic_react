import { IonContent, IonPage } from '@ionic/react';
import './Tab1.css';
import { useProfile } from '../hooks/useProfile';
import ProfileHeader from '../components/profile/ProfileHeader';
import ProfileStats from '../components/profile/ProfileStats';
import ProfileSkills from '../components/profile/ProfileSkills';
import ProfileAchievements from '../components/profile/ProfileAchievements';

const Tab1: React.FC = () => {
  const profile = useProfile();
  return (
    <IonPage>
      <IonContent fullscreen>
        <div className="relative flex min-h-screen w-full flex-col justify-between bg-[#111618] overflow-x-hidden" style={{ fontFamily: 'ui-sans-serif, system-ui, sans-serif' }}>
          <div>
            <ProfileHeader
              title="Perfil Profesional"
              initials={profile.initials}
              fullName={profile.fullName}
              level={profile.level}
              role={profile.role}
              summary={profile.summary}
            />
            <ProfileStats stats={profile.stats} />
            <ProfileSkills skills={profile.skills} />
            <ProfileAchievements achievements={profile.achievements} />
          </div>

          {/* Tabs removidas: usamos IonTabBar de App.tsx */}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
