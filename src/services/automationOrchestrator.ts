import { supabase } from '../lib/supabase';
import { fetchTodayMatches } from './matchScraper';
import { generatePredictionArticle } from './contentGenerator';
import { publishToWordPress } from './wordpressPublisher';
import { sendTelegramNotification } from './telegramNotifier';
import type { AutomationJob, WordPressConfig, TelegramConfig } from '../types/automation';

export async function runAutomationPipeline(
  wordpressConfig: WordPressConfig,
  telegramConfig: TelegramConfig
): Promise<{
  success: number;
  failed: number;
  jobs: AutomationJob[];
}> {
  const results = {
    success: 0,
    failed: 0,
    jobs: [] as AutomationJob[]
  };

  try {
    console.log('Fetching today matches...');
    const matches = await fetchTodayMatches();

    if (matches.length === 0) {
      console.log('No matches found for today');
      return results;
    }

    console.log(`Found ${matches.length} matches`);

    for (const match of matches) {
      const job: AutomationJob = {
        id: crypto.randomUUID(),
        match,
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      try {
        console.log(`Processing: ${match.homeTeam} vs ${match.awayTeam}`);

        console.log('Generating article...');
        job.status = 'generated';
        const article = await generatePredictionArticle(match);
        job.article = article;

        console.log('Publishing to WordPress...');
        const wpResult = await publishToWordPress(article, wordpressConfig);

        if (!wpResult.success) {
          throw new Error(wpResult.error || 'WordPress publish failed');
        }

        job.status = 'published';
        job.wordpressUrl = wpResult.url;

        console.log(`Published: ${wpResult.url}`);

        if (wpResult.url) {
          console.log('Sending Telegram notification...');
          const tgResult = await sendTelegramNotification(
            match,
            wpResult.url,
            telegramConfig
          );

          if (!tgResult.success) {
            throw new Error(tgResult.error || 'Telegram send failed');
          }

          job.status = 'sent';
          job.telegramSent = true;
          console.log('Telegram notification sent');
        }

        await saveJobToDatabase(job);

        results.success++;
      } catch (error) {
        console.error(`Error processing match:`, error);
        job.status = 'failed';
        job.error = error instanceof Error ? error.message : 'Unknown error';

        await saveJobToDatabase(job);

        results.failed++;
      }

      results.jobs.push(job);

      await new Promise(resolve => setTimeout(resolve, 2000));
    }

    return results;
  } catch (error) {
    console.error('Pipeline error:', error);
    return results;
  }
}

async function saveJobToDatabase(job: AutomationJob): Promise<void> {
  try {
    const { error } = await supabase.from('automation_jobs').insert({
      id: job.id,
      match_data: job.match,
      article_data: job.article,
      wordpress_url: job.wordpressUrl,
      telegram_sent: job.telegramSent,
      status: job.status,
      error_message: job.error,
      created_at: job.createdAt
    });

    if (error) {
      console.error('Error saving job to database:', error);
    }
  } catch (error) {
    console.error('Database error:', error);
  }
}

export async function getJobHistory(limit: number = 50): Promise<AutomationJob[]> {
  try {
    const { data, error } = await supabase
      .from('automation_jobs')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) throw error;

    return (data || []).map(row => ({
      id: row.id,
      match: row.match_data,
      article: row.article_data,
      wordpressUrl: row.wordpress_url,
      telegramSent: row.telegram_sent,
      status: row.status,
      error: row.error_message,
      createdAt: row.created_at
    }));
  } catch (error) {
    console.error('Error fetching job history:', error);
    return [];
  }
}

export async function scheduleAutomation(
  wordpressConfig: WordPressConfig,
  telegramConfig: TelegramConfig,
  intervalHours: number = 2
): Promise<{ message: string }> {
  const intervalMs = intervalHours * 60 * 60 * 1000;

  const runJob = async () => {
    console.log(`[${new Date().toISOString()}] Running scheduled automation...`);
    const results = await runAutomationPipeline(wordpressConfig, telegramConfig);
    console.log(`Completed: ${results.success} success, ${results.failed} failed`);
  };

  await runJob();

  setInterval(runJob, intervalMs);

  return {
    message: `Automation scheduled to run every ${intervalHours} hours`
  };
}
