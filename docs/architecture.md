# Architecture

## Private implemented runtime

```text
User
  -> Google AI Studio frontend
  -> Generation webhook
  -> n8n AI Agent
  -> OpenRouter Chat Model
  -> Respond to Webhook
  -> Editable human review
  -> Publishing webhook
  -> LinkedIn OAuth action
  -> Success confirmation
```

## Public portfolio runtime

```text
User
  -> Sanitized frontend
  -> Generation webhook example
  -> Sanitized AI workflow
  -> Editable human review
  -> Publishing webhook example
  -> Mock publisher
  -> Safe confirmation
```

## Design decision

Generation and publishing are separate because generation is reversible while publishing is an external action. Human review remains visible and testable between the two branches.

## AI-Native Data Engineer relevance

The project applies familiar Data Engineering responsibilities to an AI application:

- contract-driven data exchange
- orchestration
- input and output validation
- credential isolation
- observability
- governance
- human approval
- controlled action
