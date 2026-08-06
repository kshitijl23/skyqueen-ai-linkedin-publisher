# Setup

## Repository preparation

- [ ] Download the Google AI Studio source ZIP.
- [ ] Create the n8n public-demo workflow.
- [ ] Download the public-demo workflow JSON.
- [ ] Copy the frontend source into `frontend/app/`.
- [ ] Sanitize the n8n JSON into `n8n/workflows/`.
- [ ] Add only redacted screenshots.
- [ ] Add a short demo recording or GIF.
- [ ] Run all validation scripts.

## Frontend configuration

Use environment-driven values for webhook endpoints. The public repository contains only example values.

```text
SKYQUEEN_GENERATE_WEBHOOK_URL=https://n8n-dev.example.com/webhook/skyqueen-linkedin-generate
SKYQUEEN_PUBLISH_WEBHOOK_URL=https://n8n-dev.example.com/webhook/skyqueen-linkedin-publish
```

## Public workflow configuration

The public workflow is intended for architecture review and safe demonstration. It must not receive a live LinkedIn credential.
