import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonIcon, IonSpinner } from '@ionic/react';
import { useProfile } from '../hooks/useProfile';
import { useGithubRepos } from '../hooks/useGithubRepos';
import { linkOutline, logoGithub } from 'ionicons/icons';
import './Tab3.css';

const Tab3: React.FC = () => {
  const profile = useProfile();
  const { projects: githubProjects, loading } = useGithubRepos('maubry-ortega');

  const renderProject = (p: any) => (
    <div key={p.title || p.repo} className="rounded-lg border border-[#3b4b54] bg-[#1c2327] p-5 flex flex-col gap-3">
      <h2 className="text-white text-xl font-bold">{p.title}</h2>
      <p className="text-[#9db0b9] text-base leading-relaxed">{p.description}</p>
      <div className="flex flex-wrap gap-2 mt-1">
        {p.technologies.map((t: string) => (
          <span key={t} className="px-2.5 py-1 bg-[#253036] text-[#e8eef1] text-sm font-medium rounded-md">{t}</span>
        ))}
      </div>
      <div className="flex gap-4 pt-3 mt-1 border-t border-[#3b4b54]">
        {p.link && (
          <a href={p.link} target="_blank" rel="noreferrer" className="text-white text-sm font-bold flex items-center gap-1.5 hover:text-blue-400 transition-colors">
            <IonIcon icon={linkOutline} className="text-lg" /> Visitar Proyecto
          </a>
        )}
        {p.repo && (
          <a href={p.repo} target="_blank" rel="noreferrer" className="text-white text-sm font-bold flex items-center gap-1.5 hover:text-gray-300 transition-colors">
            <IonIcon icon={logoGithub} className="text-lg" /> Ver Repositorio
          </a>
        )}
      </div>
    </div>
  );

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Proyectos</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Proyectos</IonTitle>
          </IonToolbar>
        </IonHeader>
        <div className="bg-[#111618] min-h-screen p-4 flex flex-col gap-6 pb-8" style={{ fontFamily: 'ui-sans-serif, system-ui, sans-serif' }}>

          <div className="flex flex-col gap-4">
            <h3 className="text-white text-lg font-bold px-1">Proyectos Destacados (CV)</h3>
            {profile.projects.map(renderProject)}
          </div>

          <div className="flex flex-col gap-4 mt-2">
            <h3 className="text-white text-lg font-bold px-1 flex items-center gap-2">
              <IonIcon icon={logoGithub} />
              Repositorios de GitHub
            </h3>
            {loading ? (
              <div className="flex justify-center items-center h-20">
                <IonSpinner name="crescent" color="primary" />
              </div>
            ) : githubProjects.length === 0 ? (
              <p className="text-[#9db0b9]">No se encontraron repositorios públicos.</p>
            ) : (
              githubProjects.map(renderProject)
            )}
          </div>

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Tab3;
