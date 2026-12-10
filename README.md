<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/c5951790-81b3-49ad-867d-9422ae6e8680

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Admin password recovery

If you cannot sign in to the existing administrator account, run `npm run admin:reset-password`
in an interactive terminal. The command confirms the existing admin email, prompts for a new
password without echoing it, stores only a bcrypt hash, and invalidates existing sessions.
