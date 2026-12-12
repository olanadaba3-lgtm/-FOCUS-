
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.get('/api/health', (req, res) => {
  res.json({
    status: 'success',
    message: 'FOCUS server is running!'
  });
});

app.post('/api/teach', async (req, res) => {
  try {
    const { topic } = req.body;

    if (!topic || typeof topic !== 'string') {
      return res.status(400).json({
        error: 'Please provide a learning topic.'
      });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        error: 'AI service is not configured yet.'
      });
    }

    const { default: OpenAI } = await import('openai');
    const ai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const response = await ai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `You are FOCUS, a patient Grade 12 science teacher.
Teach clearly and step by step.
Explain difficult scientific terms in simple English.
Include:
1. Why this topic is important.
2. Main explanation.
3. Examples.
4. A short summary.
5. Five practice questions.
Use accurate educational information.`
        },
        {
          role: 'user',
          content: topic
        }
      ]
    });

    res.json({
      answer: response.choices[0].message.content
    });

  } catch (error) {
    console.error('Teaching error:', error.message);
    res.status(500).json({
      error: 'Unable to teach this topic right now.'
    });
  }
});

app.listen(PORT, () => {
  console.log(`FOCUS server running on port ${PORT}`);
});
