import crypto from 'node:crypto';
import type { Request, Response } from 'express';
import { GoogleGenAI } from '@google/genai';
import { db } from '../db.ts';

interface AiRequestBody {
  task: string;
  language?: 'en' | 'kn' | 'hi';
  payload?: Record<string, unknown>;
}

export async function handleAiRequest(req: Request, res: Response): Promise<void> {
  const body = req.body as AiRequestBody | undefined;
  if (!body?.task || typeof body.task !== 'string') {
    res.status(400).json({ error: 'Missing task field' });
    return;
  }

  const cacheKey = crypto
    .createHash('sha256')
    .update(JSON.stringify({ task: body.task, language: body.language || 'en', payload: body.payload || {} }))
    .digest('hex');

  const cached = db
    .prepare('SELECT response_json FROM ai_cache WHERE cache_key = ?')
    .get(cacheKey) as { response_json: string } | undefined;

  if (cached) {
    try {
      res.json({
        tier: 'cache',
        data: JSON.parse(cached.response_json),
      });
      return;
    } catch {
      // Proceed to cloud generation if cache entry was malformed
    }
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    res.status(503).json({
      error: 'Cloud AI unavailable: GEMINI_API_KEY is not configured.',
      fallbackAllowed: true,
    });
    return;
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const modelName = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
    const prompt = [
      'You are VidyaSetu, an assistant for rural primary government schools (Classes 1-5) in India.',
      `Return strictly valid JSON only (no markdown fences). Task: "${body.task}".`,
      `Target language code: "${body.language || 'en'}".`,
      `Input payload: ${JSON.stringify(body.payload || {})}`,
    ].join('\n');

    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const text = response.text || '{}';
    const parsed = JSON.parse(text) as Record<string, unknown>;

    db.prepare(
      'INSERT OR REPLACE INTO ai_cache (cache_key, task, response_json, updated_at) VALUES (?, ?, ?, ?)'
    ).run(cacheKey, body.task, JSON.stringify(parsed), new Date().toISOString());

    res.json({
      tier: 'cloud_gemini',
      model: modelName,
      data: parsed,
    });
  } catch (err) {
    res.status(503).json({
      error: err instanceof Error ? err.message : 'Cloud AI request failed',
      fallbackAllowed: true,
    });
  }
}
