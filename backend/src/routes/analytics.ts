import { Hono } from 'hono';
import { supabase } from '../lib/supabase';
import { z } from 'zod';

const app = new Hono();

const pageViewSchema = z.object({
  page: z.string(),
  referrer: z.string().optional(),
  userAgent: z.string().optional(),
});

// POST track page view
app.post('/pageview', async (c) => {
  try {
    const body = await c.req.json();
    const validated = pageViewSchema.parse(body);

    const { data, error } = await supabase
      .from('pageviews')
      .insert([validated])
      .select()
      .single();

    if (error) throw error;

    return c.json({ pageview: data }, 201);
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return c.json({ error: 'Validation error', details: error.issues }, 400);
    }
    return c.json({ error: error.message }, 500);
  }
});

// GET analytics summary
app.get('/summary', async (c) => {
  try {
    const days = parseInt(c.req.query('days') || '30');
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    // Get page views
    const { data: pageviews, error: pvError } = await supabase
      .from('pageviews')
      .select('page, created_at')
      .gte('created_at', startDate.toISOString());

    if (pvError) throw pvError;

    // Get game scores
    const { data: scores, error: scoresError } = await supabase
      .from('scores')
      .select('score, engagementTime, created_at')
      .gte('created_at', startDate.toISOString());

    if (scoresError) throw scoresError;

    // Get contact form submissions
    const { data: contacts, error: contactsError } = await supabase
      .from('contacts')
      .select('created_at')
      .gte('created_at', startDate.toISOString());

    if (contactsError) throw contactsError;

    // Calculate metrics
    const pageViewsByPage: Record<string, number> = {};
    pageviews?.forEach((pv) => {
      pageViewsByPage[pv.page] = (pageViewsByPage[pv.page] || 0) + 1;
    });

    const totalEngagementTime = scores?.reduce((sum, s) => sum + s.engagementTime, 0) || 0;
    const avgEngagementTime = scores?.length ? totalEngagementTime / scores.length : 0;

    return c.json({
      summary: {
        totalPageViews: pageviews?.length || 0,
        pageViewsByPage,
        totalGamePlays: scores?.length || 0,
        avgEngagementTime: Math.round(avgEngagementTime),
        totalContactSubmissions: contacts?.length || 0,
        dateRange: {
          start: startDate.toISOString(),
          end: new Date().toISOString(),
        },
      },
    });
  } catch (error: any) {
    return c.json({ error: error.message }, 500);
  }
});

// GET page views by page
app.get('/pageviews', async (c) => {
  try {
    const page = c.req.query('page');
    const limit = parseInt(c.req.query('limit') || '100');

    let query = supabase
      .from('pageviews')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (page) {
      query = query.eq('page', page);
    }

    const { data, error } = await query;

    if (error) throw error;

    return c.json({ pageviews: data || [] });
  } catch (error: any) {
    return c.json({ error: error.message }, 500);
  }
});

export default app;
