# Mock Publisher Behavior

The public-demo publishing branch should:

1. accept `body.post`
2. validate that the value is not empty
3. avoid any external publishing call
4. return a deterministic success response
5. preserve the human-approval boundary

Suggested output:

```json
{
  "success": true,
  "message": "The approved post was accepted by the public-demo publisher."
}
```
