# Frontend

This folder receives the complete Google AI Studio web-application export.

## What belongs here

Copy the extracted contents of the Google AI Studio ZIP into:

```text
frontend/app/
```

Keep the exported project structure intact. Typical files may include `package.json`, source folders, public assets, configuration files, and build files.

## What must not be copied

- `.env` files containing real values
- `node_modules`
- build output such as `dist` or `build`
- `.git` metadata from another repository
- real production webhook URLs
- Google, OpenRouter, LinkedIn, or n8n secrets
- personal account identifiers

## Required sanitization

Search the exported source for:

```text
n8n-dev.example.com
/webhook-test/
the OAuth callback URL shown in the n8n credential screen
AIza
sk-or-
tvly-
client_secret
access_token
refresh_token
```

Replace real endpoints with environment-driven configuration or `.example` placeholders before the public commit.

## Preferred public behavior

The public frontend should call a mock or disabled publishing endpoint. Do not connect public browser code to the private LinkedIn publishing workflow.
