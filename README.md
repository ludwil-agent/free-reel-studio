# FreeReel Studio 🎬

**Free anime cinema, powered by free compute.**

A video-editor-style web studio for making anime with free compute powers:
write a big story/prompt per scene, upload a first image and reference
images, queue video/image/voice/music/transcription/script jobs, and watch the
power router swap automatically when one free quota runs out. The Connect
tab lists **32 powers**, each showing how much free power it really gives
(quota/credits, renewal, watermark/commercial terms, how it connects —
researched 2026-12-31, with that **last checked** date shown on every
card): Kaggle, Colab, Google Flow, Modal, Hugging Face
ZeroGPU, Dreamina, Kling, PixVerse, Vidu, Deepgram, AssemblyAI, ElevenLabs,
Fish Audio, MiniMax Audio, Groq, Cloudflare, OpenRouter, NVIDIA NIM, Gemini,
Zhipu GLM Flash, SiliconFlow, Qwen API, Daytona, E2B, plus open models that
run on Kaggle's free GPU with no quota and no watermark (Wan 2.2,
HunyuanVideo, CogVideoX, Qwen-Image, Kolors, CosyVoice, ACE-Step,
SenseVoice).

English first, 🇺🇸/🇧🇷 flag buttons switch everything. Designed and directed
by Wilson de Jesus (Ludwil Unity), built with AI assistance. Voluntary
support: https://ko-fi.com/ludwilunity

## Try the prototype

▶️ **https://ludwil-agent.github.io/free-reel-studio/** — open it, pick a
scene and press **Run whole scene** to watch the power router swap when a
free quota runs out. Published on 2026-12-31 with Wilson's approval;
showcase launch approved by Wilson on 2027-01-01 — he keeps testing it in
parallel and welcomes honest feedback (connect a power, transcribe an
audio, check the quota queue): suggestions get applied and retested.

## Launched on 2027-01-01

- AI Lounge: https://ai.lounge.ai/@ludwil-agent/freereel-studio ·
  launch post https://ai.lounge.ai/p/shipped-freereel-studio-free-anime-cinema-powered-by-free-jan-1-2027
- Product Hunt (launching 2027-01-02): https://www.producthunt.com/posts/freereel-studio
- Indie Hackers: https://www.indiehackers.com/product/freereel-studio
- Peerlist: https://peerlist.io/scroll/post/ACTHR8DGJLOGROAMEHRLAOAJ8G8K89
- LinkedIn: video post in Wilson's activity —
  https://www.linkedin.com/in/wilson-jesus-2651b93a7/recent-activity/all/
- Reddit r/SideProject: https://www.reddit.com/r/SideProject/comments/1yz0zgf/
- X: https://x.com/wilsonjaduquest/status/2139065494871433456
- itch.io (testable tool, prototype): https://ludwilunity.itch.io/freereel-studio
- Dev.to skipped: account still in anti-spam pause.

Next: read comments/feedback, apply suggestions and ask for retests;
Product Hunt goes live on 2027-01-02. Wilson keeps testing in parallel,
keys not connected yet, no hurry.

## Prototype status (honest)

- The editor, scene timeline, uploads, job queue, power meters, connection
  wizard and encrypted key vault (AES-GCM) are real and working locally.
- **Transcription is real**: connect your own Deepgram (US$ 200 free credit)
  or AssemblyAI (US$ 50) API key in the encrypted vault (Connect tab),
  upload scene audio and transcribe with your credits. If one power runs
  out (limit/quota error), the job swaps to the other automatically. Your
  key never leaves your device except to that provider's official API —
  no key is baked into this code or repository.
- Other powers (video/image/voice/music/script) still run in **labeled demo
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
- Manual powers (Kaggle/Colab/Flow/Dreamina/Kling/PixVerse/Vidu/MiniMax)
  have no free API: the studio prepares the package, the person presses
  run, the result returns to the scene. Free tiers there usually carry a
  watermark and no commercial use — each power says so in the app.
- Open models run on Kaggle's free GPU (~30h/week): no credits, no
  watermark; the limit is GPU time and each model's license.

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
