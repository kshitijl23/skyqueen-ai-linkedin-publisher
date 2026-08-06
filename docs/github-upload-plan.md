# GitHub Upload Plan

## Repository

Use a brand-new public repository:

```text
skyqueen-ai-linkedin-publisher
```

## Important GitHub date limitation

Do not place dates in README files, documentation, screenshot filenames, status sections, or release notes.

GitHub itself records repository and commit timestamps. Those platform-generated timestamps cannot be honestly removed from a public repository. The cleanest presentation is one complete initial commit after the package is polished and validated.

## Create the repository

Create an empty repository without initializing README, `.gitignore`, or a license because those files already exist in this package.

Recommended settings:

- Owner: `kshitijl23`
- Repository: `skyqueen-ai-linkedin-publisher`
- Visibility: Public
- Description: `Human-in-the-loop AI LinkedIn content workflow using Google AI Studio, Azure-hosted n8n, OpenRouter, and LinkedIn OAuth.`

## Push one polished initial commit

**PowerShell — run from the extracted repository folder:**

```powershell
git init -b main
git add .
git status
git commit -m "Add SKYQueen human-in-the-loop AI publishing project"
git remote add origin https://github.com/kshitijl23/skyqueen-ai-linkedin-publisher.git
git push -u origin main
```

## Before `git add .`

Run:

```powershell
.\scripts\scan-secrets.ps1
.\scripts\scan-document-dates.ps1
.\scripts\validate-package.ps1
```

Open every staged file listed by `git status` and confirm that no raw export, local secret, or private screenshot is included.
