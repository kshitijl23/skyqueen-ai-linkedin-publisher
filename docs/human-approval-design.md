# Human Approval Design

## Control point

The generated post is returned to an editable text area before publishing. The user must explicitly select Publish Now.

## Why the approval step exists

- catches unsupported claims
- catches tone and formatting problems
- allows the user to correct model output
- prevents accidental external action
- preserves accountability
- proves the approved edited version was used

## Acceptance rule

The publishing payload must be created from the current text-area value, not from a cached generation response.
