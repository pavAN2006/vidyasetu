import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import * as dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { requireAuth, AuthRequest } from './src/middleware/auth.ts';
import {
  getBootstrapData,
  getOrCreateUser,
  updateUserRoleOrProfile,
  createResourceUpload,
  reviewResourceUpload,
  incrementResourceMetric,
  upsertBookmarkProgress,
  removeBookmark,
  createQuestionOrPost,
  createAnswerReply,
  markAnswerAsBest,
  toggleHelpfulVote,
  createContentReport,
  resolveContentReport,
  createTeacherCollection,
} from './src/db/queries.ts';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '2mb' }));

// Initialize Server-Side Gemini Client (with required User-Agent header)
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const GEMINI_MODEL = process.env.GEMINI_MODEL || process.env.VITE_GEMINI_MODEL || 'gemini-3.5-flash-lite';

// Local Ollama Fallback Helper (http://localhost:11434/api/generate)
async function tryLocalOllama(prompt: string): Promise<string | null> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: process.env.OLLAMA_MODEL || 'llama3.2',
        prompt,
        stream: false,
      }),
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    const data = (await res.json()) as { response?: string };
    return data.response?.trim() || null;
  } catch {
    return null;
  }
}

// Simple in-memory rate limiter for write routes (Privacy & Safety requirement)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
function checkRateLimit(ip: string, maxRequests = 40, windowMs = 60_000): boolean {
  const now = Date.now();
  if (rateLimitMap.size > 500) {
    for (const [key, val] of rateLimitMap.entries()) {
      if (now > val.resetAt) {
        rateLimitMap.delete(key);
      }
    }
  }
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxRequests) {
    return false;
  }
  entry.count += 1;
  return true;
}

app.get('/api/ai/status', (_req, res) => {
  const configured = Boolean(getGeminiClient());
  res.json({ available: configured, configured, model: GEMINI_MODEL });
});

app.post('/api/ai/generate', async (req, res) => {
  if (!checkRateLimit(req.ip || 'local', 20, 60_000)) {
    return res.status(429).json({ error: 'Too many AI requests. Please try again shortly.' });
  }
  const ai = getGeminiClient();
  if (!ai) return res.status(503).json({ error: 'Gemini API key is not configured on the server.' });
  const prompt = typeof req.body?.prompt === 'string' ? req.body.prompt.slice(0, 9000) : '';
  const language = req.body?.language === 'kn' || req.body?.language === 'hi' ? req.body.language : 'en';
  const format = req.body?.format === 'json' ? 'json' : 'text';
  if (!prompt) return res.status(400).json({ error: 'A prompt is required.' });
  const targetLanguage = language === 'kn' ? 'Kannada (ಕನ್ನಡ)' : language === 'hi' ? 'Hindi (हिन्दी)' : 'English';
  try {
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
      config: {
        systemInstruction: `You are a kind, accurate and safe learning assistant for Indian primary-school children (Classes 1–5, ages 6–11). Use simple, encouraging language. Do not request personal information or produce harmful content. Match the requested language: ${targetLanguage}. Do not invent facts not present in the prompt.`,
        ...(format === 'json' ? { responseMimeType: 'application/json' } : {}),
      },
    });
    const text = response.text?.trim();
    if (!text) return res.status(502).json({ error: 'Gemini returned an empty answer.' });
    return res.json({ text, source: 'gemini-server' });
  } catch (error) {
    console.error('Error in POST /api/ai/generate:', error);
    return res.status(502).json({ error: 'Gemini could not complete this request.' });
  }
});

app.post('/api/ai/library-preview', async (req, res) => {
  if (!checkRateLimit(req.ip || 'local', 20, 60_000)) {
    return res.status(429).json({ error: 'Too many preview requests. Please try again shortly.' });
  }
  const ai = getGeminiClient();
  if (!ai) return res.status(503).json({ error: 'Gemini API key is not configured on the server.' });

  const title = typeof req.body?.title === 'string' ? req.body.title.slice(0, 240) : '';
  const author = typeof req.body?.author === 'string' ? req.body.author.slice(0, 180) : '';
  const description = typeof req.body?.description === 'string' ? req.body.description.slice(0, 3000) : '';
  const subject = typeof req.body?.subject === 'string' ? req.body.subject.slice(0, 80) : 'Primary education';
  const grade = Number.isInteger(req.body?.grade) && req.body.grade >= 1 && req.body.grade <= 5 ? req.body.grade : null;
  const language = req.body?.language === 'kn' || req.body?.language === 'hi' ? req.body.language : 'en';
  if (!title) return res.status(400).json({ error: 'A book title is required.' });
  const languageName = language === 'kn' ? 'Kannada (ಕನ್ನಡ)' : language === 'hi' ? 'Hindi (हिन्दी)' : 'simple English';

  try {
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: `Create a safe, age-appropriate reading preview and a short comprehension quiz for primary-school learners.
Book title: ${title}
Author or publisher: ${author}
Class: ${grade ? `Class ${grade}` : 'Primary school'}
Subject: ${subject}
Catalog description: ${description}
Write the summary and quiz in ${languageName}. Do not claim details that are not supported by the provided catalog description.`,
      config: {
        systemInstruction: 'You are a careful primary-school reading companion. Never invent plot details. If the catalog description lacks book content, explain what can be inferred only from its title/metadata and make the quiz about reading comprehension habits, not fabricated facts.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            quiz: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: { type: Type.ARRAY, items: { type: Type.STRING } },
                  answerIndex: { type: Type.INTEGER },
                  explanation: { type: Type.STRING },
                },
                required: ['question', 'options', 'answerIndex', 'explanation'],
              },
            },
          },
          required: ['summary', 'quiz'],
        },
      },
    });
    const parsed: unknown = JSON.parse((response.text || '').trim());
    if (!parsed || typeof parsed !== 'object' || !('summary' in parsed) || !('quiz' in parsed) || !Array.isArray(parsed.quiz)) {
      return res.status(502).json({ error: 'Gemini returned an invalid preview.' });
    }
    return res.json({
      summary: typeof parsed.summary === 'string' ? parsed.summary : '',
      quiz: parsed.quiz.slice(0, 3),
      source: 'gemini',
    });
  } catch (error) {
    console.error('Error in POST /api/ai/library-preview:', error);
    return res.status(502).json({ error: 'Gemini could not prepare a preview. Please try again later.' });
  }
});

// Public + Optional Auth Bootstrap Route
app.get('/api/bootstrap', async (req, res) => {
  try {
    const uid = typeof req.query.uid === 'string' ? req.query.uid : undefined;
    const data = await getBootstrapData(uid);
    res.json(data);
  } catch (error: any) {
    console.error('Error in GET /api/bootstrap:', error);
    res.status(500).json({ error: error.message || 'Failed to load library data' });
  }
});

// ============================================================================
// AI CO-PILOT ENDPOINT 1: POST /api/ai/doubt-assist
// ============================================================================
app.post('/api/ai/doubt-assist', async (req, res) => {
  try {
    const {
      title = '',
      body = '',
      classGrade = 'Class 3',
      subject = 'Mathematics',
      language = 'en',
    } = req.body || {};

    const langCode = language === 'kn' || language === 'hi' ? language : 'en';
    const targetLangName =
      langCode === 'kn' ? 'Kannada (ಕನ್ನಡ)' : langCode === 'hi' ? 'Hindi (हिन्दी)' : 'simple child-friendly English';

    const systemPrompt = `You are a warm, encouraging Indian rural primary government school teacher for ${classGrade} ${subject}. Provide a short, child-friendly 3-step hint in ${targetLangName} using everyday village examples (mangoes, pebbles, rotis, trees). Keep words simple for ages 6–11 and do NOT give away the final answer directly.`;

    const promptText = `${systemPrompt}

Student Question Title: ${title}
Question Details: ${body}

Draft a concise 3-step primary-school hint in ${targetLangName}:`;

    const ai = getGeminiClient();
    if (ai) {
      try {
        const response = await ai.models.generateContent({
          model: GEMINI_MODEL,
          contents: promptText,
          config: {
            systemInstruction: systemPrompt,
          },
        });
        if (response.text) {
          return res.json({
            hint: response.text.trim(),
            source: 'gemini',
          });
        }
      } catch (geminiErr) {
        console.warn('Gemini doubt-assist fallback triggered:', geminiErr);
      }
    }

    const ollamaReply = await tryLocalOllama(promptText);
    if (ollamaReply) {
      return res.json({
        hint: ollamaReply,
        source: 'ollama',
      });
    }

    const fallbackHint =
      langCode === 'kn'
        ? `ಶಿಕ್ಷಕರ ಸುಳಿವು (${classGrade} · ${subject}):\n೧. "${title}" ಪ್ರಶ್ನೆಯನ್ನು ನಿಧಾನವಾಗಿ ಎರಡು ಬಾರಿ ಓದಿ.\n೨. ಕಲ್ಲುಗಳು, ಬೆರಳುಗಳು ಅಥವಾ ಚಿತ್ರಗಳನ್ನು ಬಳಸಿ ಹಂತ-ಹಂತವಾಗಿ ಎಣಿಸಿ.\n೩. ಉತ್ತರವನ್ನು ನಿಮ್ಮ ಸ್ಲೇಟ್ ಅಥವಾ ನೋಟ್‌ಬುಕ್‌ನಲ್ಲಿ ಮತ್ತೊಮ್ಮೆ ಪರಿಶೀಲಿಸಿ!`
        : langCode === 'hi'
        ? `शिक्षक संकेत (${classGrade} · ${subject}):\n१. "${title}" प्रश्न को धीरे-धीरे दो बार पढ़ें।\n२. उंगलियों, कंकड़ या छोटे चित्र बनाकर कदम-दर-कदम हल करें।\n३. अपना उत्तर स्लेट या कॉपी में एक बार फिर जाँचें!`
        : `Teacher Hint (${classGrade} · ${subject}):\n1. Read "${title}" slowly aloud once more.\n2. Draw small pictures or count with pebbles/fingers step by step.\n3. Check your answer once more on your slate or notebook!`;

    return res.json({
      hint: fallbackHint,
      source: 'syllabus-fallback',
    });
  } catch (error: any) {
    console.error('Error in POST /api/ai/doubt-assist:', error);
    res.json({
      hint: 'Teacher Hint: 1. Read the question slowly. 2. Draw a small picture or count with fingers. 3. Check your answer step by step!',
      source: 'graceful-fallback',
    });
  }
});

// ============================================================================
// AI CO-PILOT ENDPOINT 2: POST /api/ai/summarize-resource
// ============================================================================
app.post('/api/ai/summarize-resource', async (req, res) => {
  try {
    const {
      title = '',
      description = '',
      classGrade = 'Class 3',
      subject = 'EVS',
      contentBody = '',
      language = 'en',
    } = req.body || {};

    const langCode = language === 'kn' || language === 'hi' ? language : 'en';
    const targetLangName =
      langCode === 'kn' ? 'Kannada (ಕನ್ನಡ)' : langCode === 'hi' ? 'Hindi (हिन्दी)' : 'simple child-friendly English';

    let parsedText = String(contentBody || description || '');
    try {
      const pages = JSON.parse(String(contentBody || ''));
      if (Array.isArray(pages) && pages.length > 0) {
        parsedText = pages
          .map((p: any) => `${p.heading || ''}: ${p.body || ''} (${p.keyFormula || ''})`)
          .join('\n\n');
      }
    } catch {
      // Plain text contentBody or description
    }
    if (description && !parsedText.includes(description)) {
      parsedText = `${description}\n\n${parsedText}`;
    }

    const promptText = `You are an Indian Primary Government School teacher for ${classGrade} ${subject}.
Summarize the lesson into 3 simple, child-friendly revision bullets and 3 visual-friendly Multiple Choice Questions (MCQs) in ${targetLangName}.
Lesson Title: ${title}
Class & Subject: ${classGrade} · ${subject}
Lesson Content:
${parsedText}`;

    const ai = getGeminiClient();
    if (ai) {
      try {
        const response = await ai.models.generateContent({
          model: GEMINI_MODEL,
          contents: promptText,
          config: {
            systemInstruction: `You are an Indian Primary School curriculum designer for ${classGrade} ${subject} (ages 6-11). Produce 3 short revision takeaways and 3 simple self-check MCQs strictly in ${targetLangName}.`,
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                bullets: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: 'Exactly 3 short child-friendly takeaways.',
                },
                quiz: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      question: { type: Type.STRING },
                      options: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                      },
                      correctIndex: { type: Type.INTEGER },
                      explanation: { type: Type.STRING },
                    },
                    required: ['question', 'options', 'correctIndex', 'explanation'],
                  },
                },
              },
              required: ['bullets', 'quiz'],
            },
          },
        });

        const rawJson = (response.text ?? '').trim();
        if (rawJson) {
          const parsed = JSON.parse(rawJson);
          if (
            Array.isArray(parsed.bullets) &&
            parsed.bullets.length > 0 &&
            Array.isArray(parsed.quiz) &&
            parsed.quiz.length > 0
          ) {
            return res.json({
              bullets: parsed.bullets.slice(0, 3),
              quiz: parsed.quiz.slice(0, 3),
              source: 'gemini',
            });
          }
        }
      } catch (geminiErr) {
        console.warn('Gemini summarize-resource fallback triggered:', geminiErr);
      }
    }

    const ollamaRaw = await tryLocalOllama(
      `${promptText}\nRespond ONLY with valid JSON: {"bullets":["point 1","point 2","point 3"],"quiz":[{"question":"...","options":["A","B","C","D"],"correctIndex":0,"explanation":"..."}]}`
    );
    if (ollamaRaw) {
      try {
        const jsonMatch = ollamaRaw.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          if (Array.isArray(parsed.bullets) && Array.isArray(parsed.quiz)) {
            return res.json({
              bullets: parsed.bullets.slice(0, 3),
              quiz: parsed.quiz.slice(0, 3),
              source: 'ollama',
            });
          }
        }
      } catch {
        // Fall through to deterministic primary quiz
      }
    }

    let pagesList: Array<{ heading?: string; body?: string; keyFormula?: string }> = [];
    try {
      const p = JSON.parse(String(contentBody || '[]'));
      if (Array.isArray(p)) pagesList = p;
    } catch {
      pagesList = [];
    }

    const firstFormula =
      pagesList.find((p) => p.keyFormula)?.keyFormula || `${classGrade} · ${subject}`;
    const firstHeading = pagesList[0]?.heading || title || 'Lesson Idea';
    const secondHeading = pagesList[1]?.heading || 'Practice Step';

    if (langCode === 'kn') {
      return res.json({
        bullets: [
          `ಮುಖ್ಯ ವಿಷಯ: ${firstHeading}`,
          `ನೆನಪಿಡುವ ನಿಯಮ: ${firstFormula}`,
          `ಅಭ್ಯಾಸ: ${secondHeading} — ನಿಮ್ಮ ನೋಟ್‌ಬುಕ್‌ನಲ್ಲಿ ೨ ಉದಾಹರಣೆಗಳನ್ನು ಬರೆಯಿರಿ.`,
        ],
        quiz: [
          {
            question: `"${title}" ಪಾಠದ ಮುಖ್ಯ ನಿಯಮ ಯಾವುದು?`,
            options: [firstFormula, 'ಪಾಠ ಓದದೆ ಊಹಿಸುವುದು', 'ಅಭ್ಯಾಸ ಬಿಡುವುದು', 'ಯಾವುದೂ ಅಲ್ಲ'],
            correctIndex: 0,
            explanation: `ಸರಿ! "${firstFormula}" ಈ ಪಾಠದ ಮುಖ್ಯ ನಿಯಮವಾಗಿದೆ.`,
          },
          {
            question: 'ಹೊಸ ಪಾಠವನ್ನು ಚೆನ್ನಾಗಿ ಕಲಿಯಲು ಉತ್ತಮ ದಾರಿ ಯಾವುದು?',
            options: [
              'ಗಟ್ಟಿಯಾಗಿ ಓದಿ, ಬರೆದು ಅಭ್ಯಾಸ ಮಾಡುವುದು',
              'ಪುಸ್ತಕ ಮುಚ್ಚಿಡುವುದು',
              'ಕೇವಲ ಮೊದಲ ಸಾಲು ಓದುವುದು',
              'ಪ್ರಶ್ನೆ ಕೇಳದಿರುವುದು',
            ],
            correctIndex: 0,
            explanation: 'ಗಟ್ಟಿಯಾಗಿ ಓದಿ ಮತ್ತು ಬರೆದು ಅಭ್ಯಾಸ ಮಾಡಿದರೆ ಪಾಠ ಬೇಗನೆ ನೆನಪಿನಲ್ಲಿ ಉಳಿಯುತ್ತದೆ!',
          },
        ],
        source: 'syllabus-fallback',
      });
    }

    if (langCode === 'hi') {
      return res.json({
        bullets: [
          `मुख्य बात: ${firstHeading}`,
          `याद रखने का नियम: ${firstFormula}`,
          `अभ्यास: ${secondHeading} — अपनी कॉपी में 2 छोटे उदाहरण लिखें।`,
        ],
        quiz: [
          {
            question: `"${title}" पाठ का मुख्य नियम क्या है?`,
            options: [firstFormula, 'बिना पढ़े अंदाज़ा लगाना', 'अभ्यास छोड़ देना', 'इनमें से कोई नहीं'],
            correctIndex: 0,
            explanation: `बहुत बढ़िया! "${firstFormula}" इस पाठ का सबसे ज़रूरी नियम है।`,
          },
          {
            question: 'नया पाठ याद रखने का सबसे अच्छा तरीका क्या है?',
            options: [
              'उंगली रखकर ज़ोर से पढ़ना और स्लेट पर लिखना',
              'किताब बंद कर देना',
              'सिर्फ़ पहला शब्द पढ़ना',
              'सवाल न पूछना',
            ],
            correctIndex: 0,
            explanation: 'ज़ोर से पढ़कर और लिखकर अभ्यास करने से हर पाठ जल्दी याद हो जाता है!',
          },
        ],
        source: 'syllabus-fallback',
      });
    }

    return res.json({
      bullets: [
        `Main Idea: ${firstHeading} — read each line aloud slowly.`,
        `Key Rule to Remember: ${firstFormula}`,
        `Classroom Practice: ${secondHeading} — try 2 small examples on your slate.`,
      ],
      quiz: [
        {
          question: `Which key idea did we learn in "${title || firstHeading}"?`,
          options: [
            firstFormula,
            'Skip reading the steps',
            'Guess without counting',
            'Close the book early',
          ],
          correctIndex: 0,
          explanation: `Well done! "${firstFormula}" is the key rule highlighted in this lesson.`,
        },
        {
          question: `What is the best way to practice "${firstHeading}"?`,
          options: [
            'Memorize without understanding',
            'Read aloud, use pictures or counting blocks, and check step by step',
            'Skip the practice questions',
            'Only look at the cover title',
          ],
          correctIndex: 1,
          explanation:
            'Reading aloud and checking step by step helps you remember the lesson and earn stars!',
        },
      ],
      source: 'syllabus-fallback',
    });
  } catch (error: any) {
    console.error('Error in POST /api/ai/summarize-resource:', error);
    res.json({
      bullets: [
        'Read each line slowly aloud with a friend or teacher.',
        'Use pictures, fingers, or pebbles to understand the main idea.',
        'Practice 2 small examples on your slate to earn your star!',
      ],
      quiz: [
        {
          question: 'What helps us learn a primary lesson best?',
          options: [
            'Reading aloud and practicing step by step',
            'Skipping the lesson pages',
            'Guessing without reading',
            'None of the above',
          ],
          correctIndex: 0,
          explanation: 'Reading aloud and practicing step by step builds strong foundations!',
        },
      ],
      source: 'graceful-fallback',
    });
  }
});

// Sync or Register Authenticated User Profile
app.post('/api/auth/sync', requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    const { role, classGrade, schoolId, name } = req.body || {};
    const dbUser = await getOrCreateUser(
      req.user.uid,
      req.user.email || `${req.user.uid}@govschool.edu.in`,
      name || req.user.name,
      role,
      classGrade,
      schoolId ? Number(schoolId) : undefined
    );
    res.json({ user: dbUser });
  } catch (error: any) {
    console.error('Error in POST /api/auth/sync:', error);
    res.status(500).json({ error: error.message || 'Failed to synchronize user account' });
  }
});

// Update User Profile / Role / Class / Preferred Language / Verified Teacher status
app.patch('/api/users/:uid', requireAuth, async (req: AuthRequest, res) => {
  try {
    const targetUid = req.params.uid;
    const { role, classGrade, preferredLanguage, schoolId, verifiedTeacher } = req.body || {};
    const updated = await updateUserRoleOrProfile(targetUid, {
      ...(role ? { role } : {}),
      ...(classGrade ? { classGrade } : {}),
      ...(preferredLanguage ? { preferredLanguage } : {}),
      ...(schoolId ? { schoolId: Number(schoolId) } : {}),
      ...(typeof verifiedTeacher === 'boolean' ? { verifiedTeacher } : {}),
    });
    res.json({ user: updated });
  } catch (error: any) {
    console.error('Error in PATCH /api/users/:uid:', error);
    res.status(500).json({ error: error.message || 'Failed to update user profile' });
  }
});

// Teacher Resource Upload (3-step form with file-type & size validation)
app.post('/api/resources', requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!checkRateLimit(req.ip || 'local', 15, 60_000)) {
      return res.status(429).json({ error: 'Rate limit exceeded. Please wait a minute.' });
    }
    const {
      title,
      description,
      classGrade,
      subject,
      language,
      resourceType,
      authorName,
      schoolId,
      license,
      tagsCsv,
      fileSizeKb,
      pageCount,
      contentBody,
      fileName,
      uploaderRole,
    } = req.body || {};

    if (!title || !description || !classGrade || !subject) {
      return res.status(400).json({ error: 'Title, description, class, and subject are required.' });
    }

    const sizeKb = Number(fileSizeKb) || 95;
    if (sizeKb > 5120) {
      return res.status(400).json({ error: 'File exceeds the 5 MB low-bandwidth limit.' });
    }

    const safeName = String(fileName || 'study-guide.pdf').toLowerCase();
    const allowedExts = ['.pdf', '.mp4', '.mp3', '.txt', '.md', '.doc', '.docx'];
    if (!allowedExts.some((ext) => safeName.endsWith(ext))) {
      return res.status(400).json({ error: 'Unsupported file type. Allowed: PDF, MP4, MP3, DOC.' });
    }

    const created = await createResourceUpload({
      title: String(title).trim(),
      description: String(description).trim(),
      classGrade: String(classGrade),
      subject: String(subject),
      language: String(language || 'en'),
      resourceType: String(resourceType || 'notes'),
      authorName: String(authorName || req.user?.name || 'Teacher'),
      uploaderUid: req.user?.uid || 'teacher-meera-01',
      schoolId: Number(schoolId) || 1,
      license: String(license || 'CC BY-SA 4.0'),
      tagsCsv: String(tagsCsv || ''),
      fileSizeKb: sizeKb,
      pageCount: Number(pageCount) || 2,
      contentBody: typeof contentBody === 'string' ? contentBody : JSON.stringify(contentBody || []),
      fileName: safeName,
      autoApprove: uploaderRole === 'super_admin',
    });

    res.status(201).json({ resource: created });
  } catch (error: any) {
    console.error('Error in POST /api/resources:', error);
    res.status(500).json({ error: error.message || 'Failed to upload resource' });
  }
});

// Admin / School Admin Moderation: Approve or Reject Resource Upload
app.post('/api/resources/:id/review', requireAuth, async (req: AuthRequest, res) => {
  try {
    const resourceId = Number(req.params.id);
    const { status, reviewerComment, reviewerName, isTeacherPick } = req.body || {};
    if (status !== 'approved' && status !== 'rejected') {
      return res.status(400).json({ error: 'Status must be approved or rejected.' });
    }

    const updated = await reviewResourceUpload({
      resourceId,
      status,
      reviewerComment: String(reviewerComment || ''),
      reviewerUid: req.user?.uid || 'superadmin-officer-01',
      reviewerName: String(reviewerName || req.user?.name || 'Education Officer'),
      isTeacherPick: Boolean(isTeacherPick),
    });

    res.json({ resource: updated });
  } catch (error: any) {
    console.error('Error in POST /api/resources/:id/review:', error);
    res.status(500).json({ error: error.message || 'Failed to review resource' });
  }
});

// Increment Views or Downloads Counter
app.post('/api/resources/:id/metric', async (req, res) => {
  try {
    const resourceId = Number(req.params.id);
    const field = req.body?.field === 'downloads' ? 'downloads' : 'views';
    const updated = await incrementResourceMetric(resourceId, field);
    res.json({ resource: updated });
  } catch (error: any) {
    console.error('Error in POST /api/resources/:id/metric:', error);
    res.status(500).json({ error: error.message || 'Failed to update metric' });
  }
});

// Save Bookmark / Reading Progress / Offline Status
app.post('/api/bookmarks', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { resourceId, lastPageRead, progressPercent, savedOffline } = req.body || {};
    const saved = await upsertBookmarkProgress({
      userUid: req.user?.uid || 'student-aarav-01',
      resourceId: Number(resourceId),
      lastPageRead: Number(lastPageRead) || 1,
      progressPercent: Number(progressPercent) || 25,
      savedOffline: Boolean(savedOffline),
    });
    res.json({ bookmark: saved });
  } catch (error: any) {
    console.error('Error in POST /api/bookmarks:', error);
    res.status(500).json({ error: error.message || 'Failed to save bookmark' });
  }
});

app.delete('/api/bookmarks/:resourceId', requireAuth, async (req: AuthRequest, res) => {
  try {
    const resourceId = Number(req.params.resourceId);
    const result = await removeBookmark(req.user?.uid || 'student-aarav-01', resourceId);
    res.json(result);
  } catch (error: any) {
    console.error('Error in DELETE /api/bookmarks/:resourceId:', error);
    res.status(500).json({ error: error.message || 'Failed to remove bookmark' });
  }
});

// Create Teacher Collection
app.post('/api/collections', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { title, description, creatorName, classGrade, subject, resourceIdsCsv } = req.body || {};
    if (!title || !classGrade || !subject) {
      return res.status(400).json({ error: 'Title, class, and subject are required.' });
    }
    const created = await createTeacherCollection({
      title: String(title).trim(),
      description: String(description || '').trim(),
      creatorUid: req.user?.uid || 'teacher-meera-01',
      creatorName: String(creatorName || req.user?.name || 'Teacher'),
      classGrade: String(classGrade),
      subject: String(subject),
      resourceIdsCsv: String(resourceIdsCsv || ''),
    });
    res.status(201).json({ collection: created });
  } catch (error: any) {
    console.error('Error in POST /api/collections:', error);
    res.status(500).json({ error: error.message || 'Failed to create collection' });
  }
});

// Post a Question (Student Doubt) or Teacher Best Practice Post
app.post('/api/questions', requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!checkRateLimit(req.ip || 'local', 20, 60_000)) {
      return res.status(429).json({ error: 'Rate limit exceeded. Please wait before posting again.' });
    }
    const {
      title,
      body,
      classGrade,
      subject,
      language,
      authorName,
      authorRole,
      isBestPractice,
      attachmentTitle,
    } = req.body || {};

    if (!title || !body) {
      return res.status(400).json({ error: 'Question title and description are required.' });
    }

    const created = await createQuestionOrPost({
      title: String(title).trim(),
      body: String(body).trim(),
      classGrade: String(classGrade || 'Class 3'),
      subject: String(subject || 'Mathematics'),
      language: String(language || 'en'),
      authorUid: req.user?.uid || 'student-aarav-01',
      authorName: String(authorName || req.user?.name || 'Student'),
      authorRole: String(authorRole || 'student'),
      isBestPractice: Boolean(isBestPractice),
      attachmentTitle: String(attachmentTitle || ''),
    });

    res.status(201).json({ question: created });
  } catch (error: any) {
    console.error('Error in POST /api/questions:', error);
    res.status(500).json({ error: error.message || 'Failed to post question' });
  }
});

// Post an Answer to a Question
app.post('/api/questions/:id/answers', requireAuth, async (req: AuthRequest, res) => {
  try {
    const questionId = Number(req.params.id);
    const { body, authorName, authorRole, verifiedTeacher } = req.body || {};
    if (!body || !String(body).trim()) {
      return res.status(400).json({ error: 'Answer text is required.' });
    }

    const created = await createAnswerReply({
      questionId,
      body: String(body).trim(),
      authorUid: req.user?.uid || 'teacher-meera-01',
      authorName: String(authorName || req.user?.name || 'Contributor'),
      authorRole: String(authorRole || 'teacher'),
      verifiedTeacher: Boolean(verifiedTeacher),
    });

    res.status(201).json({ answer: created });
  } catch (error: any) {
    console.error('Error in POST /api/questions/:id/answers:', error);
    res.status(500).json({ error: error.message || 'Failed to post answer' });
  }
});

// Mark an Answer as the Best Answer
app.post('/api/questions/:questionId/answers/:answerId/best', requireAuth, async (req: AuthRequest, res) => {
  try {
    const questionId = Number(req.params.questionId);
    const answerId = Number(req.params.answerId);
    const updated = await markAnswerAsBest(questionId, answerId);
    res.json({ answer: updated });
  } catch (error: any) {
    console.error('Error in POST /api/questions/:questionId/answers/:answerId/best:', error);
    res.status(500).json({ error: error.message || 'Failed to mark best answer' });
  }
});

// Upvote Question or Answer ("Helpful")
app.post('/api/votes', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { targetType, targetId } = req.body || {};
    if (targetType !== 'question' && targetType !== 'answer') {
      return res.status(400).json({ error: 'Invalid vote target type.' });
    }
    const result = await toggleHelpfulVote(
      req.user?.uid || 'student-aarav-01',
      targetType,
      Number(targetId)
    );
    res.json(result);
  } catch (error: any) {
    console.error('Error in POST /api/votes:', error);
    res.status(500).json({ error: error.message || 'Failed to submit vote' });
  }
});

// Submit a Content Moderation Report / Flag
app.post('/api/reports', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { reporterName, targetType, targetId, targetTitle, reason } = req.body || {};
    if (!reason || !targetType || !targetId) {
      return res.status(400).json({ error: 'Reason and target item are required.' });
    }
    const created = await createContentReport({
      reporterUid: req.user?.uid || 'student-aarav-01',
      reporterName: String(reporterName || req.user?.name || 'School Member'),
      targetType,
      targetId: Number(targetId),
      targetTitle: String(targetTitle || 'Community Item'),
      reason: String(reason).trim(),
    });
    res.status(201).json({ report: created });
  } catch (error: any) {
    console.error('Error in POST /api/reports:', error);
    res.status(500).json({ error: error.message || 'Failed to submit report' });
  }
});

// Resolve or Dismiss a Content Report (Admin / Education Officer)
app.post('/api/reports/:id/resolve', requireAuth, async (req: AuthRequest, res) => {
  try {
    const reportId = Number(req.params.id);
    const { status, actorName, notes } = req.body || {};
    if (status !== 'resolved' && status !== 'dismissed') {
      return res.status(400).json({ error: 'Status must be resolved or dismissed.' });
    }
    const updated = await resolveContentReport({
      reportId,
      status,
      actorUid: req.user?.uid || 'superadmin-officer-01',
      actorName: String(actorName || req.user?.name || 'Admin'),
      notes: String(notes || ''),
    });
    res.json({ report: updated });
  } catch (error: any) {
    console.error('Error in POST /api/reports/:id/resolve:', error);
    res.status(500).json({ error: error.message || 'Failed to resolve report' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`VidyaSetu server running on http://localhost:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  startServer();
}

export default app;
