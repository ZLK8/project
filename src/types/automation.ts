export interface MatchData {
  homeTeam: string;
  awayTeam: string;
  matchTime: string;
  competition: string;
  asianHandicap?: string;
  overUnder?: string;
  predictedScore?: string;
}

export interface PredictionArticle {
  title: string;
  content: string;
  excerpt: string;
  categories: string[];
  tags: string[];
}

export interface WordPressConfig {
  siteUrl: string;
  username: string;
  password: string;
}

export interface TelegramConfig {
  botToken: string;
  chatId: string;
}

export interface AutomationJob {
  id: string;
  match: MatchData;
  article?: PredictionArticle;
  wordpressUrl?: string;
  telegramSent?: boolean;
  status: 'pending' | 'generated' | 'published' | 'sent' | 'failed';
  createdAt: string;
  error?: string;
}
