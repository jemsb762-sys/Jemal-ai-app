# JEMAL AI

A mobile-friendly all-in-one AI workspace (PWA) with AI chat, focused modes for image ideas, coding, website/app planning, writing, dark/light theme, local chat history, and an installable home-screen icon.

## Deploy to Vercel
1. Upload this project to a new GitHub repository.
2. Import that repository in Vercel.
3. Add `GROQ_API_KEY` in Vercel → Project → Settings → Environment Variables. Groq offers a free tier subject to its current limits. Or add `OPENAI_API_KEY` and choose OpenAI in Settings.
4. Redeploy after adding the environment variable.

## Run locally
Install Node.js, then run `npm install` and `npx vercel dev`.

## iPhone
Open the deployed URL in Safari → Share → Add to Home Screen.

## Notes
- The interface and PWA shell can be cached for offline opening. AI requests require an internet connection.
- Image Studio currently creates image prompts/ideas; actual image generation needs a separately configured image-generation provider and is not falsely represented as active.
- For production, use server-side provider keys only. The in-browser key field is intended for personal testing; Vercel environment variables are safer.
