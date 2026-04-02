# Premium Developer Portfolio

A production-ready monorepo for a premium developer portfolio built with:

- `apps/web`: Next.js App Router, Tailwind CSS, Framer Motion, React Three Fiber
- `apps/api`: NestJS APIs for contact submissions and the AI portfolio assistant
- `packages/content`: shared portfolio content used by both frontend and backend

## Project Structure

```text
.
├── apps
│   ├── api
│   │   └── src
│   │       ├── chat
│   │       ├── contact
│   │       └── content
│   └── web
│       ├── app
│       ├── components
│       └── lib
├── packages
│   └── content
│       └── src
├── .env.example
└── package.json
```

## Features

- Cinematic hero with React Three Fiber background
- Dark mode by default with light-mode toggle
- Scroll reveals, hover motion, parallax, and progress indicator
- Interactive command palette with `Ctrl/Cmd + K`
- Terminal-inspired personality section
- Filterable project gallery
- AI chatbot grounded in portfolio content
- Voice input support when the browser exposes Web Speech APIs
- Functional contact form backed by NestJS

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Copy the environment template:

```bash
cp .env.example .env
```

3. Start the backend:

```bash
npm run dev:api
```

4. In another terminal, start the frontend:

```bash
npm run dev:web
```

5. Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

- `NEXT_PUBLIC_API_URL`: frontend target for the NestJS API
- `PORT`: backend port
- `CORS_ORIGIN`: allowed frontend origin for the API
- `MONGODB_URI`: MongoDB connection string for contact form persistence
- `OPENAI_API_KEY`: enables real AI responses for the chatbot
- `OPENAI_MODEL`: optional override for the OpenAI model used by the chatbot

If `OPENAI_API_KEY` is missing, the chatbot still works in a fallback mode using local portfolio context.
If `MONGODB_URI` points to a running MongoDB instance, contact form submissions are stored in the database.

## Deployment

### Frontend on Vercel

1. Import the repository into Vercel.
2. Set the root directory to `/`.
3. Use the install command `npm install`.
4. Use the build command:

```bash
npm run build --workspace @portfolio/web
```

5. Set `NEXT_PUBLIC_API_URL` to your deployed NestJS API URL.

### Backend on Render or Railway

1. Deploy the repo as a Node service.
2. Use the install command `npm install`.
3. Use the build command:

```bash
npm run build --workspace @portfolio/api
```

4. Use the start command:

```bash
npm run start --workspace @portfolio/api
```

5. Set `CORS_ORIGIN`, `OPENAI_API_KEY`, and `OPENAI_MODEL`.

## Customization

- Replace the placeholder identity, links, projects, and timeline data in [packages/content/src/index.ts](/Users/deepika/Desktop/portfolio/packages/content/src/index.ts).
- Adjust gradients, spacing, and motion tokens in [apps/web/app/globals.css](/Users/deepika/Desktop/portfolio/apps/web/app/globals.css) and [apps/web/tailwind.config.ts](/Users/deepika/Desktop/portfolio/apps/web/tailwind.config.ts).
- Update AI prompt behavior in [apps/api/src/chat/chat.service.ts](/Users/deepika/Desktop/portfolio/apps/api/src/chat/chat.service.ts) and [apps/api/src/content/portfolio-content.service.ts](/Users/deepika/Desktop/portfolio/apps/api/src/content/portfolio-content.service.ts).

## Performance Notes

- The 3D hero scene is intentionally lightweight and isolated to a single section.
- Shared content avoids duplicate data-fetching paths.
- The design uses lazy-ish viewport reveals and avoids large image payloads by default.
- For Lighthouse tuning, add image assets through `next/image`, keep fonts limited, and consider route-level code splitting if more pages are added.
