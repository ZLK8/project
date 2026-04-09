import { supabase } from '../lib/supabase';
import type { MatchData } from '../types/automation';

export async function fetchTodayMatches(): Promise<MatchData[]> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const { data: matches, error } = await supabase
    .from('matches')
    .select('*')
    .gte('match_date', today.toISOString())
    .lt('match_date', tomorrow.toISOString())
    .order('match_date', { ascending: true });

  if (error) {
    console.error('Error fetching matches:', error);
    return [];
  }

  return matches.map(match => ({
    homeTeam: match.home_team,
    awayTeam: match.away_team,
    matchTime: new Date(match.match_date).toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit'
    }),
    competition: match.competition,
    asianHandicap: match.asian_handicap,
    overUnder: match.over_under,
    predictedScore: match.predicted_score
  }));
}

export async function scrapeMatchesFromAPI(): Promise<MatchData[]> {
  try {
    const response = await fetch('https://api.football-data.org/v4/matches', {
      headers: {
        'X-Auth-Token': 'YOUR_API_KEY'
      }
    });

    if (!response.ok) {
      throw new Error('Failed to fetch matches');
    }

    const data = await response.json();

    return data.matches.map((match: any) => ({
      homeTeam: match.homeTeam.name,
      awayTeam: match.awayTeam.name,
      matchTime: new Date(match.utcDate).toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit'
      }),
      competition: match.competition.name,
      asianHandicap: undefined,
      overUnder: undefined,
      predictedScore: undefined
    }));
  } catch (error) {
    console.error('Error scraping matches:', error);
    return [];
  }
}
