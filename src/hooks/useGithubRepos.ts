import { useState, useEffect } from 'react';
import { Project } from '../types/profile';

export function useGithubRepos(username: string): { projects: Project[], loading: boolean } {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRepos = async () => {
            try {
                const res = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=15`);
                if (!res.ok) throw new Error('Failed to fetch repositories');
                const data = await res.json();
                const mappedProjects: Project[] = data
                    .filter((repo: any) => !repo.fork)
                    .map((repo: any) => ({
                        title: repo.name,
                        description: repo.description || 'Sin descripción',
                        technologies: repo.topics && repo.topics.length > 0 ? repo.topics : (repo.language ? [repo.language] : []),
                        repo: repo.html_url,
                        link: repo.homepage || undefined,
                    }));
                setProjects(mappedProjects);
            } catch (error) {
                console.error('Error:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchRepos();
    }, [username]);

    return { projects, loading };
}
