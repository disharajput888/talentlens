# TalentLens | Resume Skill Gap Analyzer
AI-assisted personal portfolio project with a React UI and Python REST endpoint. The default mode uses transparent keyword matching, not an ATS score. Optional local LLM feedback connects to a configured Ollama instance, sending only matched and missing skill names, not resume text. It compares anonymized resume text with target skills, shows matches and gaps, and avoids inventing qualifications.

## Local development
Terminal 1: `python server.py`
Terminal 2: `npm install && npm run dev`, then visit http://127.0.0.1:5173.
Backend tests: `python -m unittest -v`.

## Optional local AI feedback
Run Ollama locally with a model already installed, set OLLAMA_MODEL to that model name, then select the optional feedback checkbox. Without the model, keyword results remain available. No model or browser build was run in the development environment; the four keyword analyzer tests passed. Browser build requires installing React/Vite.
