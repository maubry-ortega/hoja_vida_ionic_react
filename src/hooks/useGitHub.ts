import { useState, useEffect, useMemo, useCallback } from 'react';
import { GitHubRepository, GitHubUser } from '../types/github';
import { GitHubFilters } from '../types/filters';

interface UseGitHubReturn {
  repositories: GitHubRepository[];
  filteredRepositories: GitHubRepository[];
  user: GitHubUser | null;
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  refetch: () => void;
  loadMore: () => void;
  applyFilters: (filters: GitHubFilters) => void;
  clearFilters: () => void;
}

export const useGitHub = (username: string): UseGitHubReturn => {
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [allRepositories, setAllRepositories] = useState<GitHubRepository[]>([]);
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const [filters, setFilters] = useState<GitHubFilters>({
    languages: [],
    sortBy: 'updated',
    sortOrder: 'desc',
    hasHomepage: null,
    minStars: 0,
    maxStars: 1000,
    topics: []
  });

  const fetchGitHubUser = useCallback(async () => {
    try {
      console.log('Fetching user...');
      const userResponse = await fetch(`https://api.github.com/users/${username}`);
      if (!userResponse.ok) {
        console.error('Error fetching user:', userResponse.status);
        throw new Error(`Error fetching user: ${userResponse.status}`);
      }
      const userData: GitHubUser = await userResponse.json();
      console.log('User data:', userData);
      setUser(userData);
    } catch (err) {
      console.error('Error in fetchGitHubUser:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
    }
  }, [username]);

  const fetchRepositories = useCallback(async (pageNum: number) => {
    if (pageNum === 1) setLoading(true);
    setError(null);

    try {
      console.log(`Fetching repositories, page ${pageNum}...`);
      const reposResponse = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10&page=${pageNum}`);
      if (!reposResponse.ok) {
        console.error('Error fetching repositories:', reposResponse.status);
        throw new Error(`Error fetching repositories: ${reposResponse.status}`);
      }
      const reposData: GitHubRepository[] = await reposResponse.json();
      console.log('Repositories data:', reposData);
      const publicRepos = reposData.filter(repo => 
        !repo.archived && 
        !repo.disabled && 
        repo.visibility === 'public'
      );

      if (pageNum === 1) {
        setRepositories(publicRepos);
      } else {
        setRepositories(prevRepos => [...prevRepos, ...publicRepos]);
      }

      if (reposData.length < 10) {
        setHasMore(false);
      }
    } catch (err) {
      console.error('Error in fetchRepositories:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      if (pageNum === 1) setLoading(false);
    }
  }, [username]);

  useEffect(() => {
    if (username) {
      fetchGitHubUser();
      fetchRepositories(1);
    }
  }, [username, fetchGitHubUser, fetchRepositories]);

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchRepositories(nextPage);
  };

  const refetch = () => {
    setPage(1);
    setHasMore(true);
    fetchGitHubUser();
    fetchRepositories(1);
  };

  useEffect(() => {
    setAllRepositories(repositories);
  }, [repositories]);

  const filteredRepositories = useMemo(() => {
    let filtered = [...allRepositories];

    if (filters.languages.length > 0) {
      filtered = filtered.filter(repo => repo.language && filters.languages.includes(repo.language));
    }

    if (filters.topics.length > 0) {
      filtered = filtered.filter(repo => repo.topics && filters.topics.some(topic => repo.topics!.includes(topic)));
    }

    if (filters.hasHomepage !== null) {
      filtered = filtered.filter(repo => filters.hasHomepage ? !!repo.homepage : !repo.homepage);
    }

    filtered = filtered.filter(repo => repo.stargazers_count >= filters.minStars && repo.stargazers_count <= filters.maxStars);

    filtered.sort((a, b) => {
      let comparison = 0;
      switch (filters.sortBy) {
        case 'updated':
          comparison = new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
          break;
        case 'created':
          comparison = new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
          break;
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'stars':
          comparison = b.stargazers_count - a.stargazers_count;
          break;
      }
      return filters.sortOrder === 'desc' ? comparison : -comparison;
    });

    return filtered;
  }, [allRepositories, filters]);

  const applyFilters = (newFilters: GitHubFilters) => {
    setFilters(newFilters);
  };

  const clearFilters = () => {
    setFilters({
      languages: [],
      sortBy: 'updated',
      sortOrder: 'desc',
      hasHomepage: null,
      minStars: 0,
      maxStars: Math.max(...allRepositories.map(r => r.stargazers_count), 1000),
      topics: []
    });
  };

  return {
    repositories: allRepositories, // for filters
    filteredRepositories, // for display
    user,
    loading,
    error,
    hasMore,
    refetch,
    loadMore,
    applyFilters,
    clearFilters
  };
};