# Troubleshooting

## Frontend request fails

- confirm the endpoint is correct
- confirm the request method is POST
- confirm `Content-Type` is `application/json`
- confirm the four property names match exactly
- do not use `no-cors`
- inspect the browser console
- inspect the n8n execution

## Test URL does not respond

A Test URL requires an active n8n listener. Use the Production URL only after the workflow is published.

## Generated post does not return

Confirm the generation webhook is configured to use Respond to Webhook and that the response body reads the AI Agent output.

## Edited text is not published

Confirm the Publish Now handler reads the current editable text-area value rather than the original generation response.

## Secret scan reports a finding

Do not suppress the finding until the matching content has been inspected. Replace private values with `.example` placeholders or remove the file.
