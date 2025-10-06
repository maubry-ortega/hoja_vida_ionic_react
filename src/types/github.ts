export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  clone_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  topics: string[];
  homepage: string | null;
  size: number;
  default_branch: string;
  archived: boolean;
  disabled: boolean;
  visibility: string;
}

export interface GitHubUser {
  created_at: string | number | Date;
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
}

export interface GitHubApiResponse {
  repositories: GitHubRepository[];
  user: GitHubUser;
}
