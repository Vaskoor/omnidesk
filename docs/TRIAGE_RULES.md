# Triage Rule Reference

## Buckets

- **priority** — score <= -2, or any urgent keyword (asap, urgent,
  immediately, emergency, right now)
- **praise** — score >= 2
- **normal** — everything else

## Lexicon

Negative weights: angry 2, terrible 2, worst 2, broken 2, useless 2,
complain 2, refund 1, late 1, bug 1. Positive: awesome 2, amazing 2,
excellent 2, love 2, great 1, thanks 1.

## Endpoint

`POST /api/automation/triage-preview` accepts a batch of texts and returns
bucket assignments without persisting anything.
