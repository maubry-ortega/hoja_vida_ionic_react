import React, { useState, useEffect } from 'react';
import {
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonChip,
  IonButton,
  IonIcon,
  IonSelect,
  IonSelectOption,
  IonRange,
  IonToggle,
  IonItem,
  IonLabel,
  IonText
} from '@ionic/react';
import {
  filter,
  close,
  star,
  code,
  pricetag,
  swapVertical,
  globe
} from 'ionicons/icons';
import { GitHubFilters, LanguageFilter, TopicFilter, SORT_OPTIONS, LANGUAGE_COLORS } from '../../types/filters';
import { GitHubRepository } from '../../types/github';

interface GitHubFiltersProps {
  repositories: GitHubRepository[];
  filters: GitHubFilters;
  onFiltersChange: (filters: GitHubFilters) => void;
  onClearFilters: () => void;
}

const GitHubFiltersComponent: React.FC<GitHubFiltersProps> = ({
  repositories,
  filters,
  onFiltersChange,
  onClearFilters
}) => {
  const [availableLanguages, setAvailableLanguages] = useState<LanguageFilter[]>([]);
  const [availableTopics, setAvailableTopics] = useState<TopicFilter[]>([]);
  const [maxStars, setMaxStars] = useState(1000);

  useEffect(() => {
    if (repositories.length > 0) {
      setMaxStars(Math.max(...repositories.map(r => r.stargazers_count), 1));
    }
  }, [repositories]);

  // Calculate available languages
  useEffect(() => {
    const languageMap = new Map<string, number>();
    repositories.forEach(repo => {
      if (repo.language) {
        languageMap.set(repo.language, (languageMap.get(repo.language) || 0) + 1);
      }
    });

    const languages: LanguageFilter[] = Array.from(languageMap.entries())
      .map(([language, count]) => ({
        value: language,
        label: language,
        count,
        color: LANGUAGE_COLORS[language] || LANGUAGE_COLORS['Other']
      }))
      .sort((a, b) => b.count - a.count);

    setAvailableLanguages(languages);
  }, [repositories]);

  // Calculate available topics
  useEffect(() => {
    const topicMap = new Map<string, number>();
    repositories.forEach(repo => {
      repo.topics?.forEach(topic => {
        topicMap.set(topic, (topicMap.get(topic) || 0) + 1);
      });
    });

    const topics: TopicFilter[] = Array.from(topicMap.entries())
      .map(([topic, count]) => ({
        value: topic,
        label: topic,
        count,
        color: `hsl(${Math.random() * 360}, 70%, 50%)`
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 20); // Limit to 20 most popular topics

    setAvailableTopics(topics);
  }, [repositories]);

  const handleLanguageToggle = (language: string) => {
    const newLanguages = filters.languages.includes(language)
      ? filters.languages.filter(l => l !== language)
      : [...filters.languages, language];
    onFiltersChange({ ...filters, languages: newLanguages });
  };

  const handleTopicToggle = (topic: string) => {
    const newTopics = filters.topics.includes(topic)
      ? filters.topics.filter(t => t !== topic)
      : [...filters.topics, topic];
    onFiltersChange({ ...filters, topics: newTopics });
  };

  const handleSortChange = (sortBy: string) => {
    onFiltersChange({ ...filters, sortBy: sortBy as any });
  };

  const handleSortOrderChange = (sortOrder: string) => {
    onFiltersChange({ ...filters, sortOrder: sortOrder as any });
  };

  const handleHomepageToggle = (hasHomepage: boolean) => {
    onFiltersChange({
      ...filters,
      hasHomepage: hasHomepage ? true : null
    });
  };

  const handleStarsRangeChange = (event: CustomEvent) => {
    const value = event.detail.value;
    onFiltersChange({
      ...filters,
      minStars: 0,
      maxStars: value
    });
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.languages.length > 0) count++;
    if (filters.topics.length > 0) count++;
    if (filters.hasHomepage !== null) count++;
    if (filters.maxStars < maxStars) count++;
    return count;
  };

  const activeFiltersCount = getActiveFiltersCount();

  return (
    <IonCard className="mb-3 bg-slate-800/90 border border-slate-700 rounded-2xl shadow-lg">
      <IonCardHeader className="pb-2 border-b border-slate-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <IonIcon icon={filter} className="text-blue-400 text-xl" />
            <IonCardTitle className="text-base font-bold text-white">
              Filtros
            </IonCardTitle>
          </div>
          {activeFiltersCount > 0 && (
            <div className="flex items-center space-x-2">
              <IonChip outline color="primary" className="h-6 text-xs">
                {activeFiltersCount} activo{activeFiltersCount > 1 ? 's' : ''}
              </IonChip>
              <IonButton
                fill="clear"
                size="small"
                onClick={onClearFilters}
                className="text-slate-400 hover:text-red-400 transition-colors -mr-2"
              >
                <IonIcon icon={close} slot="icon-only" />
              </IonButton>
            </div>
          )}
        </div>
      </IonCardHeader>

      <IonCardContent className="pt-4 text-sm">
        <div className="space-y-5">
          {/* --- ORDENAMIENTO --- */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-slate-300">
              <IonIcon icon={swapVertical} />
              <IonLabel className="font-semibold">Ordenar por</IonLabel>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <IonSelect
                value={filters.sortBy}
                onIonChange={(e) => handleSortChange(e.detail.value)}
                interface="popover"
                className="custom-select"
              >
                {SORT_OPTIONS.map(option => (
                  <IonSelectOption key={option.value} value={option.value}>
                    {option.label}
                  </IonSelectOption>
                ))}
              </IonSelect>
              <IonSelect
                value={filters.sortOrder}
                onIonChange={(e) => handleSortOrderChange(e.detail.value)}
                interface="popover"
                className="custom-select"
              >
                <IonSelectOption value="desc">Descendente</IonSelectOption>
                <IonSelectOption value="asc">Ascendente</IonSelectOption>
              </IonSelect>
            </div>
          </div>

          {/* --- LENGUAJES --- */}
          {availableLanguages.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-slate-300">
                <IonIcon icon={code} />
                <IonLabel className="font-semibold">Lenguajes</IonLabel>
              </div>
              <div className="flex flex-wrap gap-1">
                {availableLanguages.slice(0, 8).map(language => (
                  <IonChip
                    key={language.value}
                    outline={!filters.languages.includes(language.value)}
                    color="primary"
                    onClick={() => handleLanguageToggle(language.value)}
                    className="cursor-pointer transition-all text-xs h-6"
                  >
                    <div
                      className="w-2 h-2 rounded-full mr-2"
                      style={{ backgroundColor: language.color }}
                    />
                    <IonLabel>{language.label}</IonLabel>
                  </IonChip>
                ))}
              </div>
            </div>
          )}

          {/* --- TOPICS --- */}
          {availableTopics.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-slate-300">
                <IonIcon icon={pricetag} />
                <IonLabel className="font-semibold">Topics</IonLabel>
              </div>
              <div className="flex flex-wrap gap-1">
                {availableTopics.slice(0, 8).map(topic => (
                  <IonChip
                    key={topic.value}
                    outline={!filters.topics.includes(topic.value)}
                    color="secondary"
                    onClick={() => handleTopicToggle(topic.value)}
                    className="cursor-pointer transition-all text-xs h-6"
                  >
                    <IonLabel>{topic.label}</IonLabel>
                  </IonChip>
                ))}
              </div>
            </div>
          )}

          {/* --- OTROS FILTROS --- */}
          <div className="space-y-4">
            <IonItem lines="none" className="bg-transparent -mx-2">
              <IonIcon icon={globe} slot="start" className="text-green-400" />
              <IonLabel className="text-slate-300">Con sitio web</IonLabel>
              <IonToggle
                slot="end"
                checked={filters.hasHomepage === true}
                onIonChange={(e) => handleHomepageToggle(e.detail.checked)}
                color="success"
              />
            </IonItem>

            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2 text-slate-300">
                  <IonIcon icon={star} className="text-yellow-400" />
                  <IonLabel className="font-semibold">Estrellas</IonLabel>
                </div>
                <IonText className="text-slate-400 text-xs">
                  Hasta {filters.maxStars}
                </IonText>
              </div>
              <IonRange
                min={0}
                max={maxStars}
                step={1}
                value={filters.maxStars}
                onIonChange={handleStarsRangeChange}
                color="warning"
                className="-mx-3"
              />
            </div>
          </div>
        </div>
      </IonCardContent>
    </IonCard>
  );
};

export default GitHubFiltersComponent;
