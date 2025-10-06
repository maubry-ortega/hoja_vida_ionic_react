import React, { useState } from 'react';
import { 
  IonContent, 
  IonSpinner, 
  IonText, 
  IonButton, 
  IonIcon,
  IonRefresher,
  IonRefresherContent,
} from '@ionic/react';
import { refresh, alertCircle, code, chevronDown } from 'ionicons/icons';
import { useGitHub } from '../../hooks/useGitHub';
import GitHubProjectCard from './GitHubProjectCard';
import GitHubFiltersComponent from './GitHubFilters';
import { GitHubFilters } from '../../types/filters';

interface GitHubProjectsListProps {
  username: string;
}

const GitHubProjectsList: React.FC<GitHubProjectsListProps> = ({ username }) => {
  const { 
    repositories, 
    filteredRepositories, 
    user, 
    loading, 
    error, 
    hasMore,
    refetch, 
    loadMore,
    applyFilters, 
    clearFilters 
  } = useGitHub(username);

  const [currentFilters, setCurrentFilters] = useState<GitHubFilters>({
    languages: [],
    sortBy: 'updated',
    sortOrder: 'desc',
    hasHomepage: null,
    minStars: 0,
    maxStars: 1000,
    topics: []
  });

  const handleRefresh = (event: CustomEvent) => {
    refetch();
    setTimeout(() => {
      event.detail.complete();
    }, 1000);
  };

  const handleFiltersChange = (filters: GitHubFilters) => {
    setCurrentFilters(filters);
    applyFilters(filters);
  };

  const handleClearFilters = () => {
    const defaultFilters: GitHubFilters = {
      languages: [],
      sortBy: 'updated',
      sortOrder: 'desc',
      hasHomepage: null,
      minStars: 0,
      maxStars: Math.max(...repositories.map(r => r.stargazers_count)),
      topics: []
    };
    setCurrentFilters(defaultFilters);
    clearFilters();
  };

  if (loading) {
    return (
      <div className="p-4">
        {/* Skeleton for User Header */}
        <div className="bg-slate-800 rounded-b-3xl p-4 mb-6 h-48 loading-skeleton animate-shimmer"></div>
        {/* Skeleton for Filters */}
        <div className="bg-slate-800 rounded-2xl p-4 mb-4 h-40 loading-skeleton animate-shimmer"></div>
        {/* Skeleton for Project List */}
        {[1, 2].map((i) => (
          <div key={i} className="bg-slate-800 rounded-2xl p-4 mb-4 h-64 loading-skeleton animate-shimmer"></div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-64 p-4">
        <div className="bg-red-900/20 border border-red-500/30 rounded-2xl p-6 w-full text-center animate-scale-in">
          <div className="relative mb-4">
            <IonIcon 
              icon={alertCircle} 
              className="text-4xl text-red-400 animate-pulse-slow"
            />
            <div className="absolute inset-0 bg-red-400 rounded-full opacity-10 animate-ping"></div>
          </div>
          <IonText className="text-center">
            <h3 className="text-lg font-bold mb-2 text-white">¡Oops! Algo salió mal</h3>
            <p className="text-xs text-slate-300 mb-4 leading-relaxed">{error}</p>
          </IonText>
          <IonButton 
            fill="solid" 
            color="danger"
            onClick={refetch}
            className="btn-smooth"
            expand="block"
            size="small"
          >
            <IonIcon icon={refresh} slot="start" />
            Reintentar
          </IonButton>
        </div>
      </div>
    );
  }

  if (repositories.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-64 p-4">
        <div className="bg-slate-800/50 border border-slate-600 rounded-2xl p-6 w-full text-center animate-scale-in">
          <div className="mb-4">
            <IonIcon 
              icon={code} 
              className="text-4xl text-slate-400 animate-pulse-slow"
            />
          </div>
          <IonText className="text-center">
            <h3 className="text-lg font-bold mb-2 text-white">No hay proyectos disponibles</h3>
            <p className="text-xs text-slate-300 mb-4 leading-relaxed">
              No se encontraron repositorios públicos para este usuario. 
              Asegúrate de que el usuario tenga repositorios públicos en GitHub.
            </p>
          </IonText>
          <IonButton 
            fill="outline" 
            onClick={refetch}
            className="btn-smooth"
            expand="block"
            size="small"
          >
            <IonIcon icon={refresh} slot="start" />
            Actualizar
          </IonButton>
        </div>
      </div>
    );
  }

  return (
    <div>
      <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
        <IonRefresherContent />
      </IonRefresher>

      {user && (
        <div className="animate-scale-in" style={{ animationDelay: '100ms' }}>
          <a 
            href={user.html_url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="block bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 text-white p-4 mb-6 shadow-2xl rounded-b-3xl hover:from-slate-700 transition-colors duration-300 no-underline"
          >
            <div className="flex flex-col items-center space-y-4">
              <div className="relative">
                <img 
                  src={user.avatar_url} 
                  alt={user.name || user.login}
                  className="w-16 h-16 rounded-full border-2 border-slate-300 shadow-xl"
                />
                <div className="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-slate-800"></div>
              </div>
              <div className="text-center">
                <h2 className="text-xl font-bold mb-1">{user.name || user.login}</h2>
                <p className="text-slate-300 text-sm mb-2">@{user.login}</p>
                {user.bio && (
                  <p className="text-xs text-slate-300 mb-3 max-w-xs mx-auto">{user.bio}</p>
                )}
                <div className="flex flex-wrap justify-center gap-3 text-xs">
                  <div className="bg-slate-700/50 px-3 py-1 rounded-full">
                    <span className="font-semibold text-slate-200">{user.public_repos}</span> repos
                  </div>
                  <div className="bg-slate-700/50 px-3 py-1 rounded-full">
                    <span className="font-semibold text-slate-200">{user.followers}</span> seguidores
                  </div>
                  <div className="bg-slate-700/50 px-3 py-1 rounded-full">
                    <span className="font-semibold text-slate-200">{user.following}</span> siguiendo
                  </div>
                </div>
              </div>
            </div>
          </a>
        </div>
      )}

      <div className="px-3 mb-4 animate-scale-in" style={{ animationDelay: '200ms' }}>
        <GitHubFiltersComponent
          repositories={repositories}
          filters={currentFilters}
          onFiltersChange={handleFiltersChange}
          onClearFilters={handleClearFilters}
        />
      </div>

      <div className="px-3 pb-6">
        <div className="flex items-center justify-between mb-4 animate-scale-in" style={{ animationDelay: '300ms' }}>
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-lg">
              <IonIcon icon={code} className="text-white text-lg" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                Mis Proyectos
              </h3>
              <p className="text-xs text-slate-400">
                {filteredRepositories.length} de {repositories.length} repositorios
              </p>
            </div>
          </div>
          <IonButton 
            fill="clear" 
            size="small"
            onClick={refetch}
            className="text-slate-300 hover:text-white transition-colors"
          >
            <IonIcon icon={refresh} />
          </IonButton>
        </div>

        {filteredRepositories.length === 0 && repositories.length > 0 ? (
          <div className="text-center py-8 animate-scale-in">
            <IonIcon icon={code} className="text-4xl text-slate-400 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">No hay resultados</h3>
            <p className="text-sm text-slate-400 mb-4">
              No se encontraron proyectos que coincidan con los filtros aplicados.
            </p>
            <IonButton 
              fill="outline" 
              onClick={handleClearFilters}
              size="small"
            >
              Limpiar filtros
            </IonButton>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredRepositories.map((repository, index) => (
              <div 
                key={repository.id}
                className="animate-scale-in"
                style={{
                  animationDelay: `${350 + index * 100}ms`,
                  animationFillMode: 'both'
                }}
              >
                <GitHubProjectCard repository={repository} />
              </div>
            ))}
          </div>
        )}

        {hasMore && (
          <div className="text-center mt-6">
            <IonButton 
              fill="outline" 
              onClick={loadMore}
              className="btn-smooth"
            >
              <IonIcon icon={chevronDown} slot="start" />
              Cargar más
            </IonButton>
          </div>
        )}
      </div>
    </div>
  );
};

export default GitHubProjectsList;