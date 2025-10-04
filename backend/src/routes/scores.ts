import { Hono } from 'hono';
import { supabase } from '../lib/supabase';
import { z } from 'zod';

const app = new Hono();

const scoreSchema = z.object({
  score: z.number().int().positive(),
  engagementTime: z.number().int().nonnegative(),
  game: z.string(),
  playerName: z.string().optional(),
});

// GET leaderboard
app.get('/', async (c) => {
  try {
    const limit = parseInt(c.req.query('limit') || '10');
    const game = c.req.query('game') || 'dino-run';

    const { data, error } = await supabase
      .from('scores')
      .select('*')
      .eq('game', game)
      .order('score', { ascending: false })
      .limit(limit);

    if (error) throw error;

    return c.json({ scores: data || [] });
  } catch (error: any) {
    return c.json({ error: error.message }, 500);
  }
});

// POST submit score
app.post('/', async (c) => {
  try {
    const body = await c.req.json();
    const validated = scoreSchema.parse(body);

    const { data, error } = await supabase
      .from('scores')
      .insert([validated])
      .select()
      .single();

    if (error) throw error;

    return c.json({ score: data }, 201);
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return c.json({ error: 'Validation error', details: error.issues }, 400);
    }
    return c.json({ error: error.message }, 500);
  }
});

// GET user's best score
app.get('/best/:game', async (c) => {
  try {
    const game = c.req.param('game');
    const playerName = c.req.query('playerName');

    let query = supabase
      .from('scores')
      .select('*')
      .eq('game', game)
      .order('score', { ascending: false })
      .limit(1);

    if (playerName) {
      query = query.eq('playerName', playerName);
    }

    const { data, error } = await query;

    if (error) throw error;

    return c.json({ bestScore: data?.[0] || null });
  } catch (error: any) {
    return c.json({ error: error.message }, 500);
  }
});

export default app;
