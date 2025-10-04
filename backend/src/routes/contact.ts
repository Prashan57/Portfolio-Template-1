import { Hono } from 'hono';
import { supabase } from '../lib/supabase';
import { z } from 'zod';

const app = new Hono();

const contactSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  subject: z.string().min(1),
  message: z.string().min(10),
});

// POST submit contact form
app.post('/', async (c) => {
  try {
    const body = await c.req.json();
    const validated = contactSchema.parse(body);

    // Save to database
    const { data, error } = await supabase
      .from('contacts')
      .insert([validated])
      .select()
      .single();

    if (error) throw error;

    // TODO: Send email via Mailtrap
    // For now, just log it
    console.log('Contact form submission:', validated);

    // In production, integrate with Mailtrap:
    // const mailtrapToken = process.env.MAILTRAP_TOKEN;
    // await fetch('https://send.api.mailtrap.io/api/send', {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${mailtrapToken}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     from: { email: 'noreply@yourportfolio.com', name: 'Portfolio Contact' },
    //     to: [{ email: process.env.CONTACT_EMAIL }],
    //     subject: `Contact Form: ${validated.subject}`,
    //     text: `From: ${validated.name} (${validated.email})\n\n${validated.message}`,
    //   }),
    // });

    return c.json({ 
      message: 'Contact form submitted successfully',
      contact: data 
    }, 201);
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return c.json({ error: 'Validation error', details: error.issues }, 400);
    }
    return c.json({ error: error.message }, 500);
  }
});

// GET all contact submissions (protected - for dashboard)
app.get('/', async (c) => {
  try {
    const limit = parseInt(c.req.query('limit') || '50');

    const { data, error } = await supabase
      .from('contacts')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) throw error;

    return c.json({ contacts: data || [] });
  } catch (error: any) {
    return c.json({ error: error.message }, 500);
  }
});

export default app;
