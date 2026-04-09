import type { PredictionArticle, WordPressConfig } from '../types/automation';

export async function publishToWordPress(
  article: PredictionArticle,
  config: WordPressConfig
): Promise<{ success: boolean; url?: string; error?: string }> {
  try {
    const auth = btoa(`${config.username}:${config.password}`);

    const categoryIds = await getCategoryIds(article.categories, config, auth);
    const tagIds = await getTagIds(article.tags, config, auth);

    const postData = {
      title: article.title,
      content: article.content,
      excerpt: article.excerpt,
      status: 'publish',
      categories: categoryIds,
      tags: tagIds,
      format: 'standard',
      meta: {
        _seo_title: article.title,
        _seo_description: article.excerpt
      }
    };

    const response = await fetch(`${config.siteUrl}/wp-json/wp/v2/posts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${auth}`
      },
      body: JSON.stringify(postData)
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`WordPress API error: ${error}`);
    }

    const data = await response.json();

    return {
      success: true,
      url: data.link
    };
  } catch (error) {
    console.error('Error publishing to WordPress:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

async function getCategoryIds(
  categoryNames: string[],
  config: WordPressConfig,
  auth: string
): Promise<number[]> {
  const ids: number[] = [];

  for (const name of categoryNames) {
    try {
      let response = await fetch(
        `${config.siteUrl}/wp-json/wp/v2/categories?search=${encodeURIComponent(name)}`,
        {
          headers: { 'Authorization': `Basic ${auth}` }
        }
      );

      let data = await response.json();

      if (data.length === 0) {
        response = await fetch(`${config.siteUrl}/wp-json/wp/v2/categories`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Basic ${auth}`
          },
          body: JSON.stringify({ name })
        });

        data = await response.json();
        ids.push(data.id);
      } else {
        ids.push(data[0].id);
      }
    } catch (error) {
      console.error(`Error getting category ${name}:`, error);
    }
  }

  return ids;
}

async function getTagIds(
  tagNames: string[],
  config: WordPressConfig,
  auth: string
): Promise<number[]> {
  const ids: number[] = [];

  for (const name of tagNames) {
    try {
      let response = await fetch(
        `${config.siteUrl}/wp-json/wp/v2/tags?search=${encodeURIComponent(name)}`,
        {
          headers: { 'Authorization': `Basic ${auth}` }
        }
      );

      let data = await response.json();

      if (data.length === 0) {
        response = await fetch(`${config.siteUrl}/wp-json/wp/v2/tags`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Basic ${auth}`
          },
          body: JSON.stringify({ name })
        });

        data = await response.json();
        ids.push(data.id);
      } else {
        ids.push(data[0].id);
      }
    } catch (error) {
      console.error(`Error getting tag ${name}:`, error);
    }
  }

  return ids;
}

export async function testWordPressConnection(
  config: WordPressConfig
): Promise<{ success: boolean; error?: string }> {
  try {
    const auth = btoa(`${config.username}:${config.password}`);

    const response = await fetch(`${config.siteUrl}/wp-json/wp/v2/users/me`, {
      headers: {
        'Authorization': `Basic ${auth}`
      }
    });

    if (!response.ok) {
      throw new Error('Authentication failed');
    }

    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Connection failed'
    };
  }
}
