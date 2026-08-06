# Export the n8n Public-Demo Workflow

## Do not export the working production workflow directly

Create a safe duplicate first.

## Prepare the public workflow in n8n

- [ ] Duplicate `WF_04_SKYQUEEN_LINKEDIN_POST_DEV`.
- [ ] Rename the duplicate `WF_04_SKYQUEEN_LINKEDIN_POST_PUBLIC_DEMO`.
- [ ] Remove pinned test data.
- [ ] Replace `LNK_PublishLinkedInPost` with `MOCK_PublishLinkedInPost`.
- [ ] Keep the publishing webhook and human-review contract.
- [ ] Return a fixed, safe JSON confirmation.
- [ ] Confirm no real external publishing action remains.

## Download the workflow

- [ ] Open the public-demo workflow.
- [ ] Open the workflow options menu.
- [ ] Select **Download**.
- [ ] Save the exported JSON outside the repository first.

n8n exports the current workflow as a JSON file.

## Sanitize the export

**PowerShell — run from the repository root:**

```powershell
.\scripts\sanitize-workflow.ps1 `
  -InputPath "C:\Path\To\Downloaded\workflow.json" `
  -OutputPath ".\n8n\workflows\skyqueen-linkedin-publisher.public-demo.json"
```

Then run:

```powershell
.\scripts\scan-secrets.ps1
.\scripts\validate-package.ps1
```

## Inspect manually

Search the final JSON for:

```text
credentials
client
secret
token
cloudapp.azure.com
email
urn:li
instanceId
webhook-test
```

Credential secret values are normally stored separately by n8n, but credential references, names, metadata, URLs, and personal identifiers can still require sanitization.
