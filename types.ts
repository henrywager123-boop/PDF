export interface PageContent {
  id: number;
  title: string;
  subtitle?: string;
  content: (string | { type: 'list'; items: string[] } | { type: 'section'; title: string; body: string })[];
  isDark?: boolean;
}
