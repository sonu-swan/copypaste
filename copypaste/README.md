# Pastebin Lite

A small Pastebin-like application built with Next.js and Vercel KV.

## Run locally
npm install
npm run dev

## Persistence
Vercel KV (Redis) is used to persist pastes across serverless requests.

## Design decisions
- Redis for atomic view tracking
- Deterministic time via TEST_MODE
- HTML escaping for XSS safety
