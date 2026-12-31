# FreeReel Studio 🎬

**Free anime cinema, powered by free compute.**

A video-editor-style web studio for making anime with free compute powers:
write a big story/prompt per scene, upload a first image and reference
images, queue video/image/voice/transcription/script jobs, and watch the
power router swap automatically when one free quota runs out — Kaggle,
Colab, Google Flow, Modal, Hugging Face ZeroGPU, Deepgram, AssemblyAI,
ElevenLabs, Groq, Cloudflare, OpenRouter, NVIDIA NIM, Gemini, Daytona, E2B.

English first, 🇺🇸/🇧🇷 flag buttons switch everything. Designed and directed
by Wilson de Jesus (Ludwil Unity), built with AI assistance. Voluntary
support: https://ko-fi.com/ludwilunity

## Try the prototype

▶️ **https://ludwil-agent.github.io/free-reel-studio/** — open it, pick a
scene and press **Run whole scene** to watch the power router swap when a
free quota runs out. Published on 2026-12-31 with Wilson's approval, for
testing; not announced on showcases yet.

## Prototype status (honest)

- The editor, scene timeline, uploads, job queue, power meters, connection
  wizard and encrypted key vault (AES-GCM) are real and working locally.
- **Transcription is real**: connect your own Deepgram (US$ 200 free credit)
  or AssemblyAI (US$ 50) API key in the encrypted vault (Connect tab),
  upload scene audio and transcribe with your credits. If one power runs
  out (limit/quota error), the job swaps to the other automatically. Your
  key never leaves your device except to that provider's official API —
  no key is baked into this code or repository.
- Other powers (video/image/voice/script) still run in **labeled demo
  mode**: routing/swap simulation using the real researched free limits
  (scaled), so the automatic swap is visible. No real video is generated
  yet. Real APIs plug in one by one; the Connect tab is the queue of
  everything usable today.
- Sign-in is a local demo entry (no real authentication yet).
- Automatic sign-up on third-party platforms is **not** done and will not
  be: their terms forbid automated account creation and require human
  verification. Each person signs in on the official site (guided, ~1 min)
  and pastes only their own API key into their encrypted vault. Passwords
  are never asked or stored.
- Manual powers (Kaggle/Colab/Flow) have no free API: the studio prepares
  the package, the person presses run, the result returns to the scene.

## Run locally

```bash
cd free-reel-studio
python3 -m http.server 8000
# open http://localhost:8000
```

## Tests

```bash
node tests/router.test.cjs
node tests/transcription.test.cjs
```

Code under PolyForm Noncommercial 1.0.0 (see LICENSE and NOTICE.md).
