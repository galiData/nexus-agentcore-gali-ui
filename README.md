# Gali AI React UI

A React + Vite implementation of the secure Streamlit chatbot experience. It mirrors the original login/signup, theme, and chat flow while leaving space to wire in Cognito auth and Bedrock Agent runtime calls.

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Copy the environment example and fill in your Cognito and Bedrock details:

```bash
cp .env.example .env
# set VITE_COGNITO_USER_POOL_ARN, VITE_COGNITO_CLIENT_ID, VITE_AGENT_RUNTIME_ARN
```

3. Run the dev server:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
```

## Notes

- When Cognito or Agent runtime values are missing, the app displays a configuration helper and falls back to demo authentication and streaming responses.
- The chat interface streams characters to mimic the Bedrock Agent Core streaming API.
