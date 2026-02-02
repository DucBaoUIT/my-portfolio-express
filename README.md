# my-portfolio-express
Personal/professional portfolio website built with Node.js + Express + EJS.

## Run locally
1) Install deps
- npm install

2) Configure env (optional)
- Copy `.env.example` to `.env`

3) Start dev server
- npm run dev

Open http://localhost:3000

## Customize content
Edit `src/site.js`.

## Deploy (generic)
This app listens on `PORT` (provided by most hosts). Set:
- Build command: `npm ci`
- Start command: `npm start`

### Deploy with Docker
Build and run locally:
- docker build -t my-portfolio-express .
- docker run -p 3000:3000 -e PORT=3000 my-portfolio-express
