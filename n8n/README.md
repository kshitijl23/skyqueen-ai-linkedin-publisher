# n8n Workflow

The public repository must contain a sanitized public-demo workflow, not the private production workflow.

## Recommended preparation inside n8n

1. Duplicate the working SKYQueen workflow.
2. Rename the copy to `WF_04_SKYQUEEN_LINKEDIN_POST_PUBLIC_DEMO`.
3. Keep the generation branch structure.
4. Replace the authenticated LinkedIn node with an Edit Fields or Code node named `MOCK_PublishLinkedInPost`.
5. Return a safe success response without calling LinkedIn.
6. Remove pinned data.
7. Save the public-demo workflow.
8. Download the workflow JSON.
9. Run the sanitization and secret-scan scripts.
10. Place the final file in `n8n/workflows/`.

## Required workflow filename

```text
n8n/workflows/skyqueen-linkedin-publisher.public-demo.json
```

## Private workflow rule

Do not export the real production workflow into this repository. Keep the authenticated LinkedIn implementation in the private n8n environment and private evidence repository.
