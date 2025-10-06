import { IonContent, IonPage } from '@ionic/react';
import GitHubProjectsList from '../components/projects/GitHubProjectsList';
import './Tab3.css';

const Tab3: React.FC = () => {
  const githubUsername = 'maubry-ortega';

  return (
    <IonPage>
      <IonContent fullscreen className="page-background">
        <GitHubProjectsList username={githubUsername} />
      </IonContent>
    </IonPage>
  );
};

export default Tab3;