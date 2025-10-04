import { Hono } from 'hono';
import { supabase } from '../lib/supabase';
import { z } from 'zod';

const app = new Hono();

const projectSchema = z.object({
  title: z.string(),
  slug: z.string(),
  description: z.string(),
  longDescription: z.string().optional(),
  tags: z.array(z.string()),
  demoUrl: z.string().url().optional(),
  githubUrl: z.string().url().optional(),
  images: z.array(z.string()).optional(),
  featured: z.boolean().optional(),
});

// GET all projects
app.get('/', async (c) => {
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return c.json({ projects: data || [] });
  } catch (error: any) {
    return c.json({ error: error.message }, 500);
  }
});

// GET project by slug
app.get('/:slug', async (c) => {
  try {
    const slug = c.req.param('slug');

    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('slug', slug)
      .single();

    if (error) throw error;

    if (!data) {
      return c.json({ error: 'Project not found' }, 404);
    }

    return c.json({ project: data });
  } catch (error: any) {
    return c.json({ error: error.message }, 500);
  }
});

// POST create project (protected)
app.post('/', async (c) => {
  try {
    const body = await c.req.json();
    const validated = projectSchema.parse(body);

    const { data, error } = await supabase
      .from('projects')
      .insert([validated])
      .select()
      .single();

    if (error) throw error;

    return c.json({ project: data }, 201);
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return c.json({ error: 'Validation error', details: error.issues }, 400);
    }
    return c.json({ error: error.message }, 500);
  }
});

// PUT update project (protected)
app.put('/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const body = await c.req.json();
    const validated = projectSchema.partial().parse(body);

    const { data, error } = await supabase
      .from('projects')
      .update(validated)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    return c.json({ project: data });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return c.json({ error: 'Validation error', details: error.issues }, 400);
    }
    return c.json({ error: error.message }, 500);
  }
});

// DELETE project (protected)
app.delete('/:id', async (c) => {
  try {
    const id = c.req.param('id');

    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', id);

    if (error) throw error;

    return c.json({ message: 'Project deleted successfully' });
  } catch (error: any) {
    return c.json({ error: error.message }, 500);
  }
});

export default app;
