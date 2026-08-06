# Export the Google AI Studio Frontend

## Recommended method

Use a local ZIP export rather than pushing directly from Google AI Studio to GitHub. This allows the frontend and n8n workflow to enter one clean repository together.

## Export steps

- [ ] Open the SKYQueen application in Google AI Studio Build mode.
- [ ] Confirm the latest working version is saved.
- [ ] Open the code or project export controls.
- [ ] Select the option to download or export the project as a ZIP file.
- [ ] Save the ZIP outside the Git repository first.
- [ ] Extract it to a temporary folder.
- [ ] Confirm the export contains the complete application source.

Google AI Studio supports exporting generated application code as a ZIP file and exporting a project to GitHub. The exact control label can vary as the Build interface changes.

## Copy into the repository

Copy the extracted application files into:

```text
frontend/app/
```

Do not copy the outer download folder if it creates unnecessary nesting.

## Clean before committing

Remove:

- `.git`
- `node_modules`
- `dist`
- `build`
- local log files
- real `.env` files
- temporary downloads

Replace:

- real generation webhook URL
- real publishing webhook URL
- private Azure hostnames
- personal project identifiers
- personal email addresses

## Validate

- [ ] The application still builds locally or in the intended development environment.
- [ ] No secret appears in the source.
- [ ] The public Publish Now action does not call the private LinkedIn workflow.
- [ ] Real endpoint values are supplied only outside the public repository.
