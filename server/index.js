import dotenv from 'dotenv';
import express from 'express';
import {
  classifyRequestWithGroq,
  getGroqModel,
  isGroqConfigured,
} from './services/groqService.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    provider: 'groq',
    configured: isGroqConfigured(),
    model: getGroqModel(),
  });
});

app.post('/api/stage1/classify', async (req, res) => {
  const {
    requestText,
    projectName,
    userProjectNature,
    userHasExistingCodebase,
  } = req.body || {};

  if (typeof requestText !== 'string' || requestText.trim().length < 15) {
    return res.status(400).json({
      error: 'Please enter a project request of at least 15 characters.',
      code: 'VALIDATION_ERROR',
    });
  }

  try {
    const result = await classifyRequestWithGroq({
      requestText: requestText.trim(),
      projectName: typeof projectName === 'string' ? projectName.trim() : '',
      userProjectNature,
      userHasExistingCodebase,
    });

    return res.json(result);
  } catch (err) {
    const status = err.statusCode || 500;
    return res.status(status).json({
      error: err.message || 'Failed to classify request.',
      code: err.code || 'INTERNAL_ERROR',
    });
  }
});

app.listen(PORT, '127.0.0.1', () => {
  console.log(
    `AI SDLC Planning API running at http://127.0.0.1:${PORT} (Groq configured: ${isGroqConfigured()})`
  );
});
