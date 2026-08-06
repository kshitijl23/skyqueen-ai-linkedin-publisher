# Testing

## Generation branch

- [ ] Send all four required properties.
- [ ] Confirm the webhook receives the JSON body.
- [ ] Confirm the AI Agent maps the four fields correctly.
- [ ] Confirm a plain-text post returns through Respond to Webhook.
- [ ] Confirm missing topic input is rejected or handled safely.
- [ ] Confirm no credential value appears in output or logs.

## Human-review boundary

- [ ] Generate a draft.
- [ ] Edit the draft visibly.
- [ ] Confirm the publishing request contains the edited value.
- [ ] Confirm the original unedited value is not sent.
- [ ] Confirm Publish Now is disabled while the request is running.

## Public-demo publishing branch

- [ ] Send `body.post`.
- [ ] Confirm empty content is rejected.
- [ ] Confirm no LinkedIn request occurs.
- [ ] Confirm a deterministic mock success response returns.

## Repository validation

**PowerShell — run from the repository root:**

```powershell
.\scripts\scan-secrets.ps1
.\scripts\scan-document-dates.ps1
.\scripts\validate-package.ps1
```
