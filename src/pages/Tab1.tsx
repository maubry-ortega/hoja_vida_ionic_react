import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonButtons, IonButton, IonIcon, IonSpinner } from '@ionic/react';
import { settingsOutline } from 'ionicons/icons';
import './Tab1.css';
import { useProfile } from '../hooks/useProfile';
import { useGitHub } from '../hooks/useGitHub';
import ProfileHeader from '../components/profile/ProfileHeader';
import ProfileStats from '../components/profile/ProfileStats';
import ProfileSkills from '../components/profile/ProfileSkills';
import ProfileAchievements from '../components/profile/ProfileAchievements';
import { GitHubRepository, GitHubUser } from '../types/github';
import { ProfileAchievement } from '../types/profile';
import ProfileBio from '../components/profile/ProfileBio';
import ProfileContact from '../components/profile/ProfileContact';

// Master list of all possible achievements
const allAchievements: Omit<ProfileAchievement, 'unlocked' | 'data'>[] = [
  {
    title: 'Primeros Pasos',
    description: 'Has configurado tu perfil de hoja de vida.',
    unlockCondition: 'Siempre desbloqueado.',
    color: '#3b82f6',
    emoji: '🚀',
    imageKeyword: 'rocket launch',
  },
  {
    title: 'Código Prolífico I',
    description: 'Has creado más de 5 repositorios públicos.',
    unlockCondition: 'Crea 5 repositorios públicos.',
    color: '#16a34a',
    emoji: '📦',
    imageKeyword: 'archive',
  },
  {
    title: 'Código Prolífico II',
    description: 'Has creado más de 15 repositorios públicos.',
    unlockCondition: 'Crea 15 repositorios públicos.',
    color: '#16a34a',
    emoji: '📚',
    imageKeyword: 'library',
  },
  {
    title: 'Políglota',
    description: 'Usas 3 o más lenguajes en tus proyectos.',
    unlockCondition: 'Usa al menos 3 lenguajes distintos.',
    color: '#8b5cf6',
    emoji: '🌐',
    imageKeyword: 'languages',
  },
  {
    title: 'Proyecto Popular',
    description: 'Un proyecto tuyo tiene más de 20 estrellas.',
    unlockCondition: 'Consigue 20 estrellas en un repo.',
    color: '#f59e0b',
    emoji: '⭐',
    imageKeyword: 'stars',
  },
  {
    title: 'Veterano de GitHub',
    description: 'Tu cuenta tiene más de 3 años.',
    unlockCondition: 'Ten una cuenta de más de 3 años.',
    color: '#64748b',
    emoji: '⏳',
    imageKeyword: 'time',
  },
  {
    title: 'Seguido por la Comunidad',
    description: 'Has alcanzado más de 25 seguidores.',
    unlockCondition: 'Consigue más de 25 seguidores.',
    color: '#ec4899',
    emoji: '❤️',
    imageKeyword: 'community',
  },
];

const generateAchievements = (repos: GitHubRepository[], user: GitHubUser | null): ProfileAchievement[] => {
  if (!user) return allAchievements.map(a => ({ ...a, unlocked: false }));

  const unlockedAchievements = allAchievements.map(achievement => {
    let unlocked = false;
    let data: Record<string, any> = {};

    switch (achievement.title) {
      case 'Primeros Pasos':
        unlocked = true;
        break;
      case 'Código Prolífico I':
        unlocked = repos.length > 5;
        data = { repoCount: repos.length };
        break;
      case 'Código Prolífico II':
        unlocked = repos.length > 15;
        data = { repoCount: repos.length };
        break;
      case 'Políglota':
        const languages = new Set(repos.map(r => r.language).filter(Boolean));
        unlocked = languages.size >= 3;
        data = { languageCount: languages.size, languages: Array.from(languages) };
        break;
      case 'Proyecto Popular':
        const popularRepo = repos.find(r => r.stargazers_count > 20);
        unlocked = !!popularRepo;
        if (popularRepo) {
          data = { repoName: popularRepo.name, stars: popularRepo.stargazers_count };
        }
        break;
      case 'Veterano de GitHub':
        const accountAge = new Date().getFullYear() - new Date(user.created_at).getFullYear();
        unlocked = accountAge > 3;
        data = { years: accountAge };
        break;
      case 'Seguido por la Comunidad':
        unlocked = user.followers > 25;
        data = { followers: user.followers };
        break;
      default:
        unlocked = false;
    }
    return { ...achievement, unlocked, data };
  });

  return unlockedAchievements.sort((a, b) => Number(b.unlocked) - Number(a.unlocked));
};

const Tab1: React.FC = () => {
  const profile = useProfile();
  const { user, repositories, loading: githubLoading } = useGitHub('maubry-ortega');

  const dynamicAchievements = generateAchievements(repositories, user);

  return (
    <IonPage>
      <IonHeader translucent={true} className="ion-no-border">
        <IonToolbar>
          <IonTitle className="text-white font-bold">Perfil</IonTitle>
          <IonButtons slot="end">
            <IonButton>
              <IonIcon slot="icon-only" icon={settingsOutline} className="text-slate-400" />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="page-background">
        <div className="ion-padding">
          <div className="animate-scale-in" style={{ animationDelay: '50ms' }}>
            <ProfileHeader fullName={profile.fullName} level={profile.level} role={profile.role} />
          </div>
          <div className="animate-scale-in" style={{ animationDelay: '100ms' }}>
            <ProfileBio bio={profile.bio} />
          </div>
          <div className="animate-scale-in" style={{ animationDelay: '150ms' }}>
            <ProfileContact contact={profile.contact} />
          </div>
          <div className="animate-scale-in" style={{ animationDelay: '200ms' }}>
            <ProfileStats stats={profile.stats} />
          </div>
          <div className="animate-scale-in" style={{ animationDelay: '250ms' }}>
            <ProfileSkills skills={profile.skills} />
          </div>
          
          {githubLoading ? (
            <div className="flex justify-center p-8">
              <IonSpinner name="crescent" color="primary" />
            </div>
          ) : (
            <div className="animate-scale-in" style={{ animationDelay: '350ms' }}>
              <ProfileAchievements achievements={dynamicAchievements} />
            </div>
          )}

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
