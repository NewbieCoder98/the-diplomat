# The Diplomat - Corporate Email Translator

Transform angry emails into professional corporate communication using AI.

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and add your OpenAI API key:

```bash
cp .env.example .env.local
```

Then edit `.env.local` and add your API key:
```
OPENAI_API_KEY=sk-your-api-key-here
```

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the app.

## Features

- Clean, minimalist UI with Tailwind CSS
- Real-time translation from informal to corporate Greek
- Copy to clipboard functionality
- Loading states and error handling
- Responsive design

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Lucide React (icons)
- OpenAI GPT-4 API
