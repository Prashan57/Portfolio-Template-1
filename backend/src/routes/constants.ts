import { Hono } from 'hono';
import { supabase } from '../lib/supabase';
import { z } from 'zod';

const app = new Hono();

const constantSchema = z.object({
  key: z.string(),
  value: z.any(),
  category: z.string().optional(),
});

// GET all constants
app.get('/', async (c) => {
  try {
    const category = c.req.query('category');

    let query = supabase
      .from('constants')
      .select('*')
      .order('category', { ascending: true });

    if (category) {
      query = query.eq('category', category);
    }

    const { data, error } = await query;

    if (error) throw error;

    // Transform to key-value object
    const constants: Record<string, any> = {};
    data?.forEach((item) => {
      constants[item.key] = item.value;
    });

    return c.json({ constants });
  } catch (error: any) {
    return c.json({ error: error.message }, 500);
  }
});

// GET constant by key
app.get('/:key', async (c) => {
  try {
    const key = c.req.param('key');

    const { data, error } = await supabase
      .from('constants')
      .select('*')
      .eq('key', key)
      .single();

    if (error) throw error;

    if (!data) {
      return c.json({ error: 'Constant not found' }, 404);
    }

    return c.json({ constant: data });
  } catch (error: any) {
    return c.json({ error: error.message }, 500);
  }
});

// POST create/update constant (protected)
app.post('/', async (c) => {
  try {
    const body = await c.req.json();
    const validated = constantSchema.parse(body);

    // Upsert (insert or update if exists)
    const { data, error } = await supabase
      .from('constants')
      .upsert([validated], { onConflict: 'key' })
      .select()
      .single();

    if (error) throw error;

    return c.json({ constant: data }, 201);
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return c.json({ error: 'Validation error', details: error.issues }, 400);
    }
    return c.json({ error: error.message }, 500);
  }
});

// PUT update constant (protected)
app.put('/:key', async (c) => {
  try {
    const key = c.req.param('key');
    const body = await c.req.json();

    const { data, error } = await supabase
      .from('constants')
      .update({ value: body.value })
      .eq('key', key)
      .select()
      .single();

    if (error) throw error;

    return c.json({ constant: data });
  } catch (error: any) {
    return c.json({ error: error.message }, 500);
  }
});

// DELETE constant (protected)
app.delete('/:key', async (c) => {
  try {
    const key = c.req.param('key');

    const { error } = await supabase
      .from('constants')
      .delete()
      .eq('key', key);

    if (error) throw error;

    return c.json({ message: 'Constant deleted successfully' });
  } catch (error: any) {
    return c.json({ error: error.message }, 500);
  }
});

export default app;
