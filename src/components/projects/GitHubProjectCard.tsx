import React from 'react';
import { IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonChip, IonIcon, IonText } from '@ionic/react';
import { GitHubRepository } from '../../types/github';
import { star, gitBranch, code, calendar, globe, time, logoGithub, pricetag } from 'ionicons/icons';
import { LANGUAGE_COLORS } from '../../types/filters';

interface GitHubProjectCardProps {
  repository: GitHubRepository;
}

const StatItem: React.FC<{ icon: string; label: string; value: string | number; colorClass: string }> = ({ icon, label, value, colorClass }) => (
  <div className="flex items-center space-x-2">
    <IonIcon icon={icon} className={`text-sm ${colorClass}`} />
    <div className="text-xs">
      <p className="text-slate-400">{label}</p>
      <p className="font-bold text-slate-200">{value}</p>
    </div>
  </div>
);

const GitHubProjectCard: React.FC<GitHubProjectCardProps> = ({ repository }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric', month: 'short', day: 'numeric'
    });
  };

  const languageColor = repository.language ? LANGUAGE_COLORS[repository.language] || '#ccc' : '#ccc';

  return (
    <IonCard className="bg-slate-800/50 border border-slate-700 rounded-2xl shadow-xl transition-transform duration-300 hover:-translate-y-1">
      <IonCardHeader className="border-b border-slate-700/50">
        <IonCardTitle className="text-lg font-bold text-white flex items-center">
          <IonIcon icon={logoGithub} className="text-slate-300 mr-3 text-xl" />
          {repository.name}
        </IonCardTitle>
        {repository.description && (
          <IonText className="text-sm text-slate-400 mt-2 block leading-relaxed">
            {repository.description}
          </IonText>
        )}
      </IonCardHeader>

      <IonCardContent className="pt-4">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <StatItem icon={star} label="Estrellas" value={repository.stargazers_count} colorClass="text-yellow-400" />
          <StatItem icon={gitBranch} label="Forks" value={repository.forks_count} colorClass="text-purple-400" />
          <StatItem icon={calendar} label="Creado" value={formatDate(repository.created_at)} colorClass="text-green-400" />
          <StatItem icon={time} label="Actualizado" value={formatDate(repository.updated_at)} colorClass="text-orange-400" />
        </div>

        {/* Language */}
        {repository.language && (
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: languageColor }}></div>
            <p className="text-sm font-semibold text-slate-300">{repository.language}</p>
          </div>
        )}

        {/* Topics */}
        {repository.topics && repository.topics.length > 0 && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-1">
              {repository.topics.slice(0, 5).map((topic) => (
                <IonChip key={topic} outline={true} className="text-xs h-6 bg-slate-700/50 border-slate-600">
                  <IonLabel className="text-slate-300">{topic}</IonLabel>
                </IonChip>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-2 pt-3 border-t border-slate-700/50">
          <a
            href={repository.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 btn-smooth bg-slate-700/80 text-white px-4 py-2.5 rounded-lg text-center text-sm font-semibold hover:bg-slate-600/80 flex items-center justify-center"
          >
            <IonIcon icon={logoGithub} className="mr-2" />
            Ver en GitHub
          </a>
          {repository.homepage && (
            <a
              href={repository.homepage}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 btn-smooth bg-blue-600/80 text-white px-4 py-2.5 rounded-lg text-center text-sm font-semibold hover:bg-blue-500/80 flex items-center justify-center"
            >
              <IonIcon icon={globe} className="mr-2" />
              Ver Demo
            </a>
          )}
        </div>
      </IonCardContent>
    </IonCard>
  );
};

export default GitHubProjectCard;
