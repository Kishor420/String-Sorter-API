# String Sorter API

A server-side API endpoint that receives a string, splits it into characters, sorts them alphabetically, and returns the sorted array. Built with **Angular 18**, **Angular Material**, and **Vercel Serverless Functions**.

## API

### `POST /api/sort`

Accepts a JSON body with a `data` field and returns the sorted characters.

**Request:**

```json
{ "data": "example" }
```

**Response:**

```json
{ "word": ["a", "e", "e", "l", "m", "p", "x"] }
```

### `GET /api/validate?url=...&email=...`

Proxies the Supabase validation endpoint (avoids CORS). Pass your API URL and email to test your endpoint against the official checker.

## Front-end

The Angular app has two tabs:

1. **Try It** — enter any string and see the sorted result in real time.
2. **Validate** — enter your email and API URL to run the official validation check.

## Local Development

### Prerequisites

- Node.js >= 18
- Yarn (`npm install -g yarn`)
- Vercel CLI (`npm install -g vercel`)

### Setup

```bash
yarn install
```

### Run locally (full stack)

```bash
vercel dev
```

This starts the Angular dev server and the serverless API functions together on `http://localhost:3000`.

### Run Angular only

```bash
yarn start
```

Starts the Angular dev server on `http://localhost:4200`. API calls will not work unless you also have the API running.

### Build for production

```bash
yarn build
```

Output goes to `dist/endpoint-job-application/browser/`.

## Deploy to Vercel

1. Push the repo to GitHub.
2. Go to [vercel.com](https://vercel.com) and import the repository.
3. Vercel will auto-detect the config from `vercel.json` and deploy.
4. Your API endpoint will be at `https://your-app.vercel.app/api/sort`.

### Test the deployed endpoint

Replace the placeholders and open this URL in a browser:

```
https://yhxzjyykdsfkdrmdxgho.supabase.co/functions/v1/application-task?url=YOUR_API_URL&email=YOUR_EMAIL
```

Or use the **Validate** tab in the deployed front-end.

## Tech Stack

- Angular 18 (standalone components, signals)
- Angular Material (custom violet/cyan theme)
- Vercel Serverless Functions (TypeScript)
- Yarn
