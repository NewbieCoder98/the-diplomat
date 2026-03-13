import OpenAI from 'openai';

// Σύνδεση με το OpenRouter ΜΕ "Ταυτότητα" (Headers) για να μη μας κόβει τα free requests
const openai = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,
  defaultHeaders: {
    "HTTP-Referer": "http://localhost:3000", // Λέμε στο OpenRouter από πού ερχόμαστε
    "X-Title": "The Diplomat App",           // Δίνουμε το όνομα της εφαρμογής μας
  }
});

export async function POST(request: Request) {
  try {
    const { text } = await request.json();

    if (!text || typeof text !== 'string') {
      return Response.json({ error: 'Text is required' }, { status: 400 });
    }

    if (!process.env.OPENROUTER_API_KEY) {
      return Response.json({ error: 'OpenRouter API key is not configured' }, { status: 500 });
    }

    // Δοκιμάζουμε ένα από τα πιο γρήγορα δωρεάν μοντέλα της λίστας σου
    const completion = await openai.chat.completions.create({
      model: 'stepfun/step-3.5-flash:free',
      messages: [
        {
          role: 'system',
          content: 'You are an expert in corporate communication. Translate the following rough, emotional, or informal Greek text into a highly professional, polite, and diplomatic corporate email in Greek. Return ONLY the translated email text.'
        },
        {
          role: 'user',
          content: text
        }
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    const translation = completion.choices[0]?.message?.content || '';

    if (!translation) {
      return Response.json({ error: 'No translation generated' }, { status: 500 });
    }

    return Response.json({ translation });
  } catch (error: any) {
    console.error('Translation error:', error);

    // Πιο αναλυτικό error για να ξέρουμε ακριβώς τι μας απαντάει το OpenRouter
    const errorMessage = error.response?.data?.error?.message || error.message || 'Άγνωστο σφάλμα';

    return Response.json(
      { error: `OpenRouter API error: ${errorMessage}` },
      { status: 500 }
    );
  }
}
