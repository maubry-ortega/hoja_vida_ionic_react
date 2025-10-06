export interface GitHubFilters {
  languages: string[];
  sortBy: 'updated' | 'created' | 'name' | 'stars';
  sortOrder: 'asc' | 'desc';
  hasHomepage: boolean | null;
  minStars: number;
  maxStars: number;
  topics: string[];
}

export interface FilterOption {
  value: string;
  label: string;
  count: number;
  color?: string;
}

export interface LanguageFilter extends FilterOption {
  color: string;
}

export interface TopicFilter extends FilterOption {
  color: string;
}

export interface SortOption {
  value: 'updated' | 'created' | 'name' | 'stars';
  label: string;
  icon: string;
}

export const SORT_OPTIONS: SortOption[] = [
  { value: 'updated', label: 'Más recientes', icon: 'time' },
  { value: 'created', label: 'Más antiguos', icon: 'calendar' },
  { value: 'stars', label: 'Más populares', icon: 'star' },
  { value: 'name', label: 'Alfabético', icon: 'text' }
];

export const LANGUAGE_COLORS: Record<string, string> = {
  'JavaScript': '#f7df1e',
  'TypeScript': '#3178c6',
  'Python': '#3776ab',
  'Java': '#ed8b00',
  'C++': '#00599c',
  'C#': '#239120',
  'Go': '#00add8',
  'Rust': '#000000',
  'PHP': '#777bb4',
  'Ruby': '#cc342d',
  'Swift': '#fa7343',
  'Kotlin': '#7f52ff',
  'HTML': '#e34f26',
  'CSS': '#1572b6',
  'Vue': '#4fc08d',
  'React': '#61dafb',
  'Angular': '#dd0031',
  'Node.js': '#339933',
  'Dart': '#0175c2',
  'Shell': '#89e051',
  'PowerShell': '#012456',
  'R': '#276dc3',
  'Scala': '#dc322f',
  'Clojure': '#5881d6',
  'Haskell': '#5e5086',
  'Elixir': '#4e2a8e',
  'Erlang': '#a90533',
  'F#': '#378bba',
  'OCaml': '#3be133',
  'Lua': '#000080',
  'Perl': '#39457e',
  'MATLAB': '#e16737',
  'Assembly': '#6e4c13',
  'C': '#a8b9cc',
  'Objective-C': '#438eff',
  'Groovy': '#4298b8',
  'Julia': '#a270ba',
  'Nim': '#ffc200',
  'Crystal': '#000100',
  'Zig': '#f7a41d',
  'V': '#4f87c4',
  'D': '#ba595e',
  'Nix': '#7e7eff',
  'Terraform': '#623ce4',
  'Dockerfile': '#384d54',
  'Makefile': '#427819',
  'CMake': '#064f8c',
  'YAML': '#cb171e',
  'JSON': '#000000',
  'Markdown': '#083fa1',
  'TeX': '#3d6117',
  'Other': '#6b7280'
};
