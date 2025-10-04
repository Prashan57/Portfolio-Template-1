import { Hono } from 'hono';
import { supabase } from '../lib/supabase';
import { z } from 'zod';

const app = new Hono();

const blogSchema = z.object({
  title: z.string(),
  slug: z.string(),
  excerpt: z.string(),
  content: z.string(),
  tags: z.array(z.string()),
  readTime: z.string().optional(),
  published: z.boolean().optional(),
});

// GET all blogs
app.get('/', async (c) => {
  try {
    const published = c.req.query('published');

    let query = supabase
      .from('blogs')
      .select('*')
      .order('created_at', { ascending: false });

    if (published === 'true') {
      query = query.eq('published', true);
    }

    const { data, error } = await query;

    if (error) throw error;

    return c.json({ blogs: data || [] });
  } catch (error: any) {
    return c.json({ error: error.message }, 500);
  }
});

// GET blog by slug
app.get('/:slug', async (c) => {
  try {
    const slug = c.req.param('slug');

    const { data, error } = await supabase
      .from('blogs')
      .select('*')
      .eq('slug', slug)
      .single();

    if (error) throw error;

    if (!data) {
      return c.json({ error: 'Blog post not found' }, 404);
    }

    return c.json({ blog: data });
  } catch (error: any) {
    return c.json({ error: error.message }, 500);
  }
});

// POST create blog (protected)
app.post('/', async (c) => {
  try {
    const body = await c.req.json();
    const validated = blogSchema.parse(body);

    const { data, error } = await supabase
      .from('blogs')
      .insert([validated])
      .select()
      .single();

    if (error) throw error;

    return c.json({ blog: data }, 201);
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return c.json({ error: 'Validation error', details: error.issues }, 400);
    }
    return c.json({ error: error.message }, 500);
  }
});

// PUT update blog (protected)
app.put('/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const body = await c.req.json();
    const validated = blogSchema.partial().parse(body);

    const { data, error } = await supabase
      .from('blogs')
      .update(validated)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    return c.json({ blog: data });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return c.json({ error: 'Validation error', details: error.issues }, 400);
    }
    return c.json({ error: error.message }, 500);
  }
});

// DELETE blog (protected)
app.delete('/:id', async (c) => {
  try {
    const id = c.req.param('id');

    const { error } = await supabase
      .from('blogs')
      .delete()
      .eq('id', id);

    if (error) throw error;

    return c.json({ message: 'Blog post deleted successfully' });
  } catch (error: any) {
    return c.json({ error: error.message }, 500);
  }
});

export default app;
