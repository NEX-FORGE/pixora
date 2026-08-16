# Pixora

Pixora is a creative workspace demo built with Express + EJS. It includes the landing page, login/register flows, editor, template gallery, uploads, AI tools UI, and workspace project management.

## Local development

1. Install dependencies
   ```bash
   npm install
   ```
2. Start the app
   ```bash
   npm start
   ```
3. Open the app in your browser
   ```text
   http://localhost:3000
   ```

## Environment

Create a `.env` file in the project root for any local configuration you want to use.

Example:
```bash
SESSION_SECRET=pixora-demo-secret
PORT=3000
```

## GitHub-ready repo

This project is structured to be committed to GitHub directly. The repository ignores local-only files such as `.env`, `node_modules`, cookies, and Vercel metadata.

## Vercel deployment

1. Push this folder to GitHub.
2. Import the repository into Vercel.
3. Set the root directory to the project root.
4. Use the default Node.js runtime.
5. Deploy.

This project includes a `vercel.json` file and a serverless wrapper in `api/index.js` so the Express app can run on Vercel.

## Notes

- The app uses in-memory demo data for projects, uploads, and templates.
- AI tools are intentionally shown as unconfigured when the backend provider is not present.
- This is a demo app and is best suited for local development or a Vercel preview deployment.
