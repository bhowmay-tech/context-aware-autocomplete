# Context-Aware Smart Autocomplete

![Context-Aware Smart Autocomplete Preview](./assets/preview.svg)

> **Language Modeling (MINOR PROJECT 13)** · Part of the [BHOWMAVERSE](https://github.com/bhowmay-tech/bhowmaverse) Project Ecosystem by **Gagan Sai Sarva Bhowma**.

## Problem Statement

Simple prefix matching ignores the preceding words, producing awkward and repetitive suggestions.

## Solution

Builds an in-memory Trie for prefix lookup combined with a smoothed Bigram/Trigram Markov transition model trainable on any custom text corpus.

## Key Features

- Real Trie prefix completion + N-gram context ranking
- Trainable live on custom domain text
- Probability confidence bars per suggestion
- Instant Tab-accept interactive editor
- Zero external API dependencies

## Architecture

```mermaid
flowchart LR
  UI["Interactive Web UI (HTML/CSS/JS)"] --> API["Node.js REST API (server.mjs)"]
  API --> ENGINE["Core Engine (src/engine.mjs)"]
  ENGINE --> DEMO["Deterministic Local Demo / Algorithmic Mode"]
  ENGINE -. Optional env key .-> EXT["External AI API (Optional)"]
```

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for module responsibilities and extension points.

## Tech Stack

- **Node.js**
- **Trie Data Structure**
- **N-Gram Markov Model**
- **REST API**
- **HTML/CSS/JS**

## Getting Started

### Prerequisites
- Node.js **18+** (zero external npm install required — runs natively using Node built-ins)

### Installation & Run

```bash
git clone https://github.com/bhowmay-tech/context-aware-autocomplete.git
cd context-aware-autocomplete
cp .env.example .env   # optional — demo/algorithmic mode works out of the box
npm start
```

Open **http://localhost:4113** in your browser.

### Run Automated Tests

```bash
npm test
```

## Environment Variables (Optional)

| Variable | Description | Default |
|---|---|---|
| `PORT` | HTTP server port | `4113` |
| `AI_API_KEY` | Optional external AI API key for enhanced synthesis | _(not set — local engine active)_ |

> Never commit `.env` files or API keys.

## License

MIT License — see [LICENSE](./LICENSE).
