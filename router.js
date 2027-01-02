/* FreeReel Studio — power router (pure logic, testable in Node and browser).
   One queue, ordered forces per job type. When a force runs out, the job
   swaps to the next force automatically; a failed job returns to the queue
   and is never lost. Demo capacities are scaled so the swap is visible in
   minutes; `realLimit` carries the researched free limit (31/12/2026). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.FreeReelRouter = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // freePower = how much free power each force really gives (researched
  // 31/12/2026): amount, renewal, watermark/commercial terms. lastChecked
  // is that same real research date, shown on every power card. Numbers only
  // as checked; where the source does not publish, it says so. `open: true`
  // = open model that runs on Kaggle free GPU (no quota, no watermark).
  var CATALOG = [
    {"id": "zerogpu", "name": "Hugging Face ZeroGPU", "types": ["video", "image"], "mode": "api", "unit": "min", "demoCapacity": 5, "demoUsed": 4, "renew": "daily", "realLimit": "5 min/day free (RTX PRO 6000)", "site": "https://huggingface.co/settings/tokens", "lastChecked": "2026-12-31", "freePower": {"en": "5 min/day of RTX PRO 6000 GPU, renews daily. No watermark. Connect: API key in your vault.", "pt": "5 min/dia de GPU RTX PRO 6000, renova todo dia. Sem marca d’água. Conexão: chave de API no cofre."}},
    {"id": "modal", "name": "Modal", "types": ["video", "image", "code"], "mode": "api", "unit": "USD", "demoCapacity": 30, "demoUsed": 26, "renew": "monthly", "realLimit": "US$ 30/month compute (~55h T4), card on file", "site": "https://modal.com/settings/tokens", "lastChecked": "2026-12-31", "freePower": {"en": "US$ 30/month of compute (~55h of T4 GPU), renews monthly. Needs a card on file; overage charges. Connect: API key in your vault.", "pt": "US$ 30/mês de compute (~55h de GPU T4), renova todo mês. Pede cartão em arquivo; o excedente cobra. Conexão: chave de API no cofre."}},
    {"id": "dreamina", "name": "Dreamina (Seedance)", "types": ["video", "image"], "mode": "manual", "unit": "credits", "demoCapacity": 120, "demoUsed": 30, "renew": "daily", "realLimit": "120 credits/day free (~24s of 720p video/day)", "site": "https://dreamina.capcut.com", "lastChecked": "2026-12-31", "freePower": {"en": "120 credits/day free (~24s of 720p video/day), renews daily, no card. Watermark, no commercial use on free. Connect: manual package — generate on their site, attach here.", "pt": "120 créditos/dia grátis (~24s de vídeo 720p/dia), renova todo dia, sem cartão. Marca d’água, sem uso comercial no gratuito. Conexão: pacote manual — gera no site deles e anexa aqui."}},
    {"id": "flow", "name": "Google Flow (Veo)", "types": ["video", "image"], "mode": "manual", "unit": "clips", "demoCapacity": 5, "demoUsed": 2, "renew": "daily", "realLimit": "~5 Veo Lite clips/day + Nano Banana images", "site": "https://labs.google/flow", "lastChecked": "2026-12-31", "freePower": {"en": "50 credits/day (~5 Veo Lite clips/day + Nano Banana images), renews daily, no card. Connect: manual package on Google’s site.", "pt": "50 créditos/dia (~5 clipes Veo Lite/dia + imagens Nano Banana), renova todo dia, sem cartão. Conexão: pacote manual no site do Google."}},
    {"id": "pixverse", "name": "PixVerse", "types": ["video"], "mode": "manual", "unit": "credits", "demoCapacity": 30, "demoUsed": 10, "renew": "daily", "realLimit": "60 credits at signup + 30/day, up to 540p, watermark", "site": "https://pixverse.ai", "lastChecked": "2026-12-31", "freePower": {"en": "60 credits at signup + 30/day (renews daily, no rollover), up to 540p. Watermark, no commercial use on free. Connect: manual package.", "pt": "60 créditos no cadastro + 30/dia (renova todo dia, não acumula), até 540p. Marca d’água, sem uso comercial no gratuito. Conexão: pacote manual."}},
    {"id": "vidu", "name": "Vidu (Shengshu)", "types": ["video"], "mode": "manual", "unit": "credits", "demoCapacity": 40, "demoUsed": 20, "renew": "monthly", "realLimit": "Free login credits (~20s/month at 540p), amount not published", "site": "https://www.vidu.com", "lastChecked": "2026-12-31", "freePower": {"en": "Free signup/daily-login credits — amount not published (~20s/month at 540p in checks). Watermark, no commercial use on free. Connect: manual package.", "pt": "Créditos grátis de cadastro/login diário — quantidade não divulgada (~20s/mês a 540p nas conferências). Marca d’água, sem uso comercial no gratuito. Conexão: pacote manual."}},
    {"id": "kling", "name": "Kling AI", "types": ["video"], "mode": "manual", "unit": "credits", "demoCapacity": 66, "demoUsed": 60, "renew": "monthly", "realLimit": "Free credits only at signup/monthly login, amount not published; watermark, 720p cap", "site": "https://klingai.com", "lastChecked": "2026-12-31", "freePower": {"en": "Free plan has NO daily/monthly credits published — only signup/monthly-login credits, amount not disclosed (checks saw 10–66, less than one 5s clip). Kling 4.5 Preview is paid-only. Watermark, no commercial use, 720p cap. API is paid. Connect: manual package with whatever credits your account has.", "pt": "O plano gratuito NÃO tem crédito diário/mensal publicado — só crédito de cadastro/login mensal, quantidade não divulgada (conferências viram 10–66, menos que um clipe de 5s). O Kling 4.5 Preview é só pago. Marca d’água, sem uso comercial, teto 720p. API é paga. Conexão: pacote manual com os créditos que sua conta tiver."}},
    {"id": "wan", "name": "Wan 2.2 (open, Kaggle)", "types": ["video"], "mode": "manual", "open": true, "unit": "GPU h", "demoCapacity": 30, "demoUsed": 0, "renew": "weekly", "realLimit": "Open model (Apache-2.0), runs on Kaggle free GPU — no quota, no watermark", "site": "https://www.kaggle.com", "lastChecked": "2026-12-31", "freePower": {"en": "Open model, Apache-2.0: no credits, no watermark, commercial use allowed. Limit is Kaggle’s ~30h GPU/week. Connect: open-model package — press run on Kaggle.", "pt": "Modelo aberto, Apache-2.0: sem créditos, sem marca d’água, uso comercial permitido. O limite é a GPU gratuita do Kaggle (~30h/semana). Conexão: pacote de modelo aberto — aperta rodar no Kaggle."}},
    {"id": "hunyuanvideo", "name": "HunyuanVideo 1.5 (open, Kaggle)", "types": ["video"], "mode": "manual", "open": true, "unit": "GPU h", "demoCapacity": 30, "demoUsed": 0, "renew": "weekly", "realLimit": "Open Tencent model, 480p/720p, fits Kaggle T4; commercial use allowed in Brazil", "site": "https://www.kaggle.com", "lastChecked": "2026-12-31", "freePower": {"en": "Open Tencent model (480p/720p) that fits Kaggle’s free T4: no credits, no watermark, commercial use allowed in Brazil. Limit is Kaggle’s ~30h GPU/week. Connect: open-model package on Kaggle.", "pt": "Modelo aberto da Tencent (480p/720p) que cabe na T4 gratuita do Kaggle: sem créditos, sem marca d’água, uso comercial permitido no Brasil. O limite é a GPU do Kaggle (~30h/semana). Conexão: pacote de modelo aberto no Kaggle."}},
    {"id": "cogvideox", "name": "CogVideoX-2B (open, Kaggle)", "types": ["video"], "mode": "manual", "open": true, "unit": "GPU h", "demoCapacity": 30, "demoUsed": 0, "renew": "weekly", "realLimit": "Open Zhipu model (Apache-2.0), light reserve behind Wan", "site": "https://www.kaggle.com", "lastChecked": "2026-12-31", "freePower": {"en": "Open Zhipu model, Apache-2.0, light: no credits, no watermark. Reserve behind Wan. Limit is Kaggle’s ~30h GPU/week. Connect: open-model package on Kaggle.", "pt": "Modelo aberto da Zhipu, Apache-2.0, leve: sem créditos, sem marca d’água. Reserva atrás do Wan. O limite é a GPU do Kaggle (~30h/semana). Conexão: pacote de modelo aberto no Kaggle."}},
    {"id": "kaggle", "name": "Kaggle (Google)", "types": ["video", "image"], "mode": "manual", "unit": "GPU h", "demoCapacity": 30, "demoUsed": 12, "renew": "weekly", "realLimit": "~30h GPU/week + 20h TPU/week, 2× NVIDIA T4", "site": "https://www.kaggle.com/settings", "lastChecked": "2026-12-31", "freePower": {"en": "~30h GPU/week (2× NVIDIA T4) + 20h TPU/week, renews weekly, no card (phone check). This is the GPU that runs the open models. Connect: manual notebook — you press run.", "pt": "~30h de GPU/semana (2× NVIDIA T4) + 20h de TPU/semana, renova toda semana, sem cartão (confirma o celular). É a GPU que roda os modelos abertos. Conexão: notebook manual — você aperta rodar."}},
    {"id": "colab", "name": "Google Colab (free)", "types": ["video", "image"], "mode": "manual", "unit": "session", "demoCapacity": 3, "demoUsed": 0, "renew": "daily", "realLimit": "T4 when available, quota not published", "site": "https://colab.research.google.com", "lastChecked": "2026-12-31", "freePower": {"en": "NVIDIA T4 when there is room; quota not published, no guarantee. No card. Connect: manual notebook.", "pt": "NVIDIA T4 quando há vaga; cota não divulgada, sem garantia. Sem cartão. Conexão: notebook manual."}},
    {"id": "qwen-image", "name": "Qwen-Image (open, Kaggle)", "types": ["image"], "mode": "manual", "open": true, "unit": "GPU h", "demoCapacity": 30, "demoUsed": 0, "renew": "weekly", "realLimit": "Open Alibaba image model (Apache-2.0), scene/reference images, no quota", "site": "https://www.kaggle.com", "lastChecked": "2026-12-31", "freePower": {"en": "Open Alibaba image model, Apache-2.0: scene and reference images with no credits and no watermark, commercial use allowed. Limit is Kaggle’s ~30h GPU/week. Connect: open-model package on Kaggle.", "pt": "Modelo aberto de imagem da Alibaba, Apache-2.0: imagens de cena e referência sem créditos e sem marca d’água, uso comercial permitido. O limite é a GPU do Kaggle (~30h/semana). Conexão: pacote de modelo aberto no Kaggle."}},
    {"id": "kolors", "name": "Kolors (open, Kaggle)", "types": ["image"], "mode": "manual", "open": true, "unit": "GPU h", "demoCapacity": 30, "demoUsed": 0, "renew": "weekly", "realLimit": "Open Kuaishou image model; commercial use asks registration with Kuaishou", "site": "https://www.kaggle.com", "lastChecked": "2026-12-31", "freePower": {"en": "Open Kuaishou image model: no credits, no watermark; commercial use of the weights asks registration with Kuaishou. Limit is Kaggle’s ~30h GPU/week. Connect: open-model package on Kaggle (also free via SiliconFlow).", "pt": "Modelo aberto de imagem da Kuaishou: sem créditos, sem marca d’água; uso comercial dos pesos pede registro com a Kuaishou. O limite é a GPU do Kaggle (~30h/semana). Conexão: pacote de modelo aberto no Kaggle (também grátis via SiliconFlow)."}},
    {"id": "cloudflare", "name": "Cloudflare Workers AI", "types": ["image", "text", "transcription"], "mode": "api", "unit": "neurons", "demoCapacity": 10000, "demoUsed": 8200, "renew": "daily", "realLimit": "10,000 neurons/day", "site": "https://dash.cloudflare.com/profile/api-tokens", "lastChecked": "2026-12-31", "freePower": {"en": "10,000 neurons/day of open models (text, light image, Whisper), renews daily, no card. Connect: API key in your vault.", "pt": "10.000 neurons/dia de modelos abertos (texto, imagem leve, Whisper), renova todo dia, sem cartão. Conexão: chave de API no cofre."}},
    {"id": "elevenlabs", "name": "ElevenLabs", "types": ["voice"], "mode": "api", "unit": "credits", "demoCapacity": 10000, "demoUsed": 9200, "renew": "monthly", "realLimit": "10,000 credits/month (~10 min voice)", "site": "https://elevenlabs.io/app/settings/api-keys", "lastChecked": "2026-12-31", "freePower": {"en": "10,000 credits/month (~10 min of voice), renews monthly, no rollover. Commercial use restricted on free (attribution). Connect: API key in your vault.", "pt": "10.000 créditos/mês (~10 min de voz), renova todo mês, não acumula. Uso comercial restrito no gratuito (atribuição). Conexão: chave de API no cofre."}},
    {"id": "fish-audio", "name": "Fish Audio", "types": ["voice"], "mode": "api", "unit": "credits", "demoCapacity": 8000, "demoUsed": 7500, "renew": "monthly", "realLimit": "8,000 credits/month (~7 min voice) + free API model for testing", "site": "https://fish.audio", "lastChecked": "2026-12-31", "freePower": {"en": "8,000 credits/month (~7 min of voice), renews monthly, no card; personal/non-commercial on free, credit required. API has a free test model (fair use, no permanence guarantee). Connect: API key in your vault.", "pt": "8.000 créditos/mês (~7 min de voz), renova todo mês, sem cartão; uso pessoal/não comercial no gratuito, com crédito obrigatório. A API tem modelo gratuito de teste (uso justo, sem garantia de permanência). Conexão: chave de API no cofre."}},
    {"id": "gemini", "name": "Gemini API (Google)", "types": ["voice", "text"], "mode": "api", "unit": "req", "demoCapacity": 10, "demoUsed": 3, "renew": "daily", "realLimit": "TTS ~10 req/day; Flash-Lite text ~500/day", "site": "https://aistudio.google.com/apikey", "lastChecked": "2026-12-31", "freePower": {"en": "Voice ~10 requests/day and Flash-Lite text ~500/day on the free API quota, renews daily, no card. Image/video have no free API quota. Connect: API key in your vault.", "pt": "Voz ~10 pedidos/dia e texto Flash-Lite ~500/dia na cota gratuita da API, renova todo dia, sem cartão. Imagem/vídeo não têm cota gratuita na API. Conexão: chave de API no cofre."}},
    {"id": "minimax-audio", "name": "MiniMax Audio", "types": ["voice", "music"], "mode": "manual", "unit": "credits", "demoCapacity": 10000, "demoUsed": 2000, "renew": "monthly", "realLimit": "10,000 credits/month on the web (~12 min voice or ~33 songs)", "site": "https://www.minimax.io/audio", "lastChecked": "2026-12-31", "freePower": {"en": "10,000 credits/month on the website (~12 min of voice or ~33 songs), renews monthly. API has no free quota. Connect: manual package on their site.", "pt": "10.000 créditos/mês no site (~12 min de voz ou ~33 músicas), renova todo mês. A API não tem cota gratuita. Conexão: pacote manual no site deles."}},
    {"id": "cosyvoice", "name": "CosyVoice (open, Kaggle)", "types": ["voice"], "mode": "manual", "open": true, "unit": "GPU h", "demoCapacity": 30, "demoUsed": 0, "renew": "weekly", "realLimit": "Open Alibaba voice cloning (Apache-2.0), character voices, no quota", "site": "https://www.kaggle.com", "lastChecked": "2026-12-31", "freePower": {"en": "Open Alibaba voice cloning, Apache-2.0, multilingual: character voices with no credits and no watermark (with the voice owner’s consent). Limit is Kaggle’s ~30h GPU/week. Connect: open-model package on Kaggle.", "pt": "Clonagem de voz aberta da Alibaba, Apache-2.0, multilíngue: voz de personagem sem créditos e sem marca d’água (com consentimento de quem é a voz). O limite é a GPU do Kaggle (~30h/semana). Conexão: pacote de modelo aberto no Kaggle."}},
    {"id": "ace-step", "name": "ACE-Step (open, Kaggle)", "types": ["music"], "mode": "manual", "open": true, "unit": "GPU h", "demoCapacity": 30, "demoUsed": 0, "renew": "weekly", "realLimit": "Open music model (MIT), vocals in 50+ languages, commercial output allowed", "site": "https://www.kaggle.com", "lastChecked": "2026-12-31", "freePower": {"en": "Open music model, MIT license: songs with vocals in 50+ languages, runs light on Kaggle, output can be used commercially. No credits, no watermark. Limit is Kaggle’s ~30h GPU/week. Connect: open-model package on Kaggle.", "pt": "Modelo aberto de música, licença MIT: músicas com vocal em mais de 50 línguas, roda leve no Kaggle, saída pode ser usada comercialmente. Sem créditos, sem marca d’água. O limite é a GPU do Kaggle (~30h/semana). Conexão: pacote de modelo aberto no Kaggle."}},
    {"id": "deepgram", "name": "Deepgram", "types": ["transcription", "voice"], "mode": "api", "unit": "USD", "demoCapacity": 200, "demoUsed": 4, "renew": "once", "realLimit": "US$ 200 credit, never expires", "site": "https://console.deepgram.com", "lastChecked": "2026-12-31", "freePower": {"en": "US$ 200 of credit, one time, never expires (~700h of transcription estimated). REAL in this app. Connect: your own API key in your encrypted vault.", "pt": "US$ 200 de crédito, uma vez, não expira (~700h de transcrição estimadas). REAL neste app. Conexão: sua própria chave de API no cofre cifrado."}},
    {"id": "assemblyai", "name": "AssemblyAI", "types": ["transcription"], "mode": "api", "unit": "USD", "demoCapacity": 50, "demoUsed": 1, "renew": "once", "realLimit": "US$ 50 credit", "site": "https://www.assemblyai.com/app", "lastChecked": "2026-12-31", "freePower": {"en": "US$ 50 of credit, one time (up to ~185h recorded transcription). REAL in this app. Connect: your own API key in your encrypted vault.", "pt": "US$ 50 de crédito, uma vez (até ~185h de transcrição gravada). REAL neste app. Conexão: sua própria chave de API no cofre cifrado."}},
    {"id": "groq", "name": "Groq", "types": ["transcription", "text"], "mode": "api", "unit": "req", "demoCapacity": 100, "demoUsed": 90, "renew": "daily", "realLimit": "Whisper + fast LLM, daily free quota", "site": "https://console.groq.com/keys", "lastChecked": "2026-12-31", "freePower": {"en": "Whisper transcription + fast LLM on a daily free quota (checks: ~100 requests/day and 200k tokens/day per model), renews daily, no card. Connect: API key in your vault.", "pt": "Transcrição Whisper + LLM rápido em cota gratuita diária (conferências: ~100 pedidos/dia e 200 mil tokens/dia por modelo), renova todo dia, sem cartão. Conexão: chave de API no cofre."}},
    {"id": "sensevoice", "name": "SenseVoice (open, Kaggle)", "types": ["transcription"], "mode": "manual", "open": true, "unit": "GPU h", "demoCapacity": 30, "demoUsed": 0, "renew": "weekly", "realLimit": "Open Alibaba transcription; strong EN/Asian, Portuguese is not its strength", "site": "https://www.kaggle.com", "lastChecked": "2026-12-31", "freePower": {"en": "Open Alibaba transcription (FunASR): no credits, runs on Kaggle/CPU. Strong in English/Asian languages; Portuguese is not its strength — Deepgram/AssemblyAI stay better for PT. Connect: open-model package on Kaggle.", "pt": "Transcrição aberta da Alibaba (FunASR): sem créditos, roda no Kaggle/CPU. Forte em inglês/línguas asiáticas; português não é o forte — Deepgram/AssemblyAI seguem melhores para PT. Conexão: pacote de modelo aberto no Kaggle."}},
    {"id": "glm-flash", "name": "Zhipu GLM Flash", "types": ["text"], "mode": "api", "unit": "req", "demoCapacity": 100, "demoUsed": 10, "renew": "daily", "realLimit": "GLM Flash models permanently free on the API, no card", "site": "https://z.ai", "lastChecked": "2026-12-31", "freePower": {"en": "GLM Flash models permanently free on the API (text and vision), no card — exact rate limit not published. One of the best script powers. Connect: API key in your vault.", "pt": "Modelos GLM Flash gratuitos permanentes na API (texto e visão), sem cartão — limite exato de ritmo não divulgado. Das melhores forças de roteiro. Conexão: chave de API no cofre."}},
    {"id": "nvidia-nim", "name": "NVIDIA NIM", "types": ["text"], "mode": "api", "unit": "req/min", "demoCapacity": 40, "demoUsed": 5, "renew": "daily", "realLimit": "Free prototyping, ~40 req/min (trial terms)", "site": "https://build.nvidia.com", "lastChecked": "2026-12-31", "freePower": {"en": "Hosted models free for prototyping, ~40 requests/min, no card. Trial terms: testing/internal evaluation, not production. Connect: API key in your vault.", "pt": "Modelos hospedados grátis para prototipar, ~40 pedidos/min, sem cartão. Termos de trial: teste/avaliação interna, não produção. Conexão: chave de API no cofre."}},
    {"id": "siliconflow", "name": "SiliconFlow", "types": ["text", "image", "video", "voice"], "mode": "api", "unit": "USD", "demoCapacity": 1, "demoUsed": 0, "renew": "once", "realLimit": "US$ 1 starter credit, 200+ models behind one key", "site": "https://siliconflow.com", "lastChecked": "2026-12-31", "freePower": {"en": "US$ 1 starter credit, one time, 200+ models (text, image, Wan video, voice) behind one key; after that paid per use with a spend cap. Connect: API key in your vault.", "pt": "US$ 1 de crédito inicial, uma vez, mais de 200 modelos (texto, imagem, vídeo Wan, voz) numa chave só; depois pago por uso com teto de gasto. Conexão: chave de API no cofre."}},
    {"id": "qwen-api", "name": "Qwen API (Alibaba)", "types": ["text"], "mode": "api", "unit": "tokens", "demoCapacity": 1000000, "demoUsed": 0, "renew": "once", "realLimit": "~1M free tokens per eligible model for 90 days (Singapore region)", "site": "https://www.alibabacloud.com/product/modelstudio", "lastChecked": "2026-12-31", "freePower": {"en": "~1 million free tokens per eligible model, valid 90 days (Singapore region), then cheap paid. Brazilian signup works with e-mail/phone, but finishing asks a payment method on file (physical card/PayPal) — only with your OK. Connect: API key in your vault.", "pt": "~1 milhão de tokens gratuitos por modelo elegível, válidos por 90 dias (região Singapura), depois pago barato. Brasileiro cadastra com e-mail/celular, mas completar pede método de pagamento em arquivo (cartão físico/PayPal) — só com seu ok. Conexão: chave de API no cofre."}},
    {"id": "openrouter", "name": "OpenRouter :free", "types": ["text"], "mode": "api", "unit": "req", "demoCapacity": 50, "demoUsed": 12, "renew": "daily", "realLimit": "50 free req/day", "site": "https://openrouter.ai/keys", "lastChecked": "2026-12-31", "freePower": {"en": "Free models behind one key: 50 requests/day (20/min), renews daily, no card. Connect: API key in your vault.", "pt": "Modelos gratuitos numa chave só: 50 pedidos/dia (20/min), renova todo dia, sem cartão. Conexão: chave de API no cofre."}},
    {"id": "daytona", "name": "Daytona", "types": ["code"], "mode": "api", "unit": "USD", "demoCapacity": 100, "demoUsed": 2, "renew": "once", "realLimit": "US$ 100 credit", "site": "https://app.daytona.io", "lastChecked": "2026-12-31", "freePower": {"en": "US$ 100 of credit, one time, code sandbox for assembly/automation. Connect: API key in your vault.", "pt": "US$ 100 de crédito, uma vez, sandbox de código para montagem/automação. Conexão: chave de API no cofre."}},
    {"id": "e2b", "name": "E2B", "types": ["code"], "mode": "api", "unit": "USD", "demoCapacity": 100, "demoUsed": 0, "renew": "once", "realLimit": "US$ 100 credit", "site": "https://e2b.dev/dashboard", "lastChecked": "2026-12-31", "freePower": {"en": "US$ 100 of credit, one time, code sandbox for assembly/automation. Connect: API key in your vault.", "pt": "US$ 100 de crédito, uma vez, sandbox de código para montagem/automação. Conexão: chave de API no cofre."}}
  ];

  // Ordered preference per job type: automatic API forces first (they swap
  // alone), manual notebook/site forces last (package + person presses run).
  var ORDER = {
    video: ['zerogpu', 'modal', 'dreamina', 'flow', 'pixverse', 'vidu', 'kling', 'wan', 'hunyuanvideo', 'cogvideox', 'kaggle', 'colab'],
    image: ['zerogpu', 'cloudflare', 'modal', 'flow', 'dreamina', 'qwen-image', 'kolors', 'kaggle'],
    voice: ['elevenlabs', 'fish-audio', 'gemini', 'minimax-audio', 'cosyvoice', 'deepgram'],
    music: ['ace-step', 'minimax-audio', 'siliconflow'],
    transcription: ['deepgram', 'assemblyai', 'groq', 'cloudflare', 'sensevoice'],
    text: ['groq', 'glm-flash', 'nvidia-nim', 'siliconflow', 'qwen-api', 'cloudflare', 'openrouter', 'gemini'],
    code: ['modal', 'daytona', 'e2b']
  };

  // Demo cost of one job per type, in each force's own unit (scaled).
  var JOB_COST = { video: 2, image: 1, voice: 900, music: 1000, transcription: 1, text: 8, code: 2 };
  function costFor(job, force) {
    if (force.id === 'cloudflare') return job.type === 'image' ? 1500 : 900;
    if (force.id === 'modal') return 3;
    if (force.id === 'kaggle') return 4;
    if (force.id === 'flow') return 1;
    if (force.id === 'gemini') return job.type === 'voice' ? 2 : 5;
    if (force.id === 'deepgram' || force.id === 'assemblyai') return 1;
    if (force.id === 'daytona' || force.id === 'e2b') return 2;
    if (force.id === 'dreamina') return 25;
    if (force.id === 'pixverse') return 15;
    if (force.id === 'vidu') return 20;
    if (force.id === 'kling') return 30;
    if (force.open) return 4; // open model: Kaggle GPU hours
    if (force.id === 'siliconflow') return 0.05;
    if (force.id === 'qwen-api') return 5000;
    return JOB_COST[job.type] || 1;
  }

  function createState(now) {
    var forces = {};
    CATALOG.forEach(function (f) {
      forces[f.id] = Object.assign({}, f, {
        used: f.demoUsed, capacity: f.demoCapacity,
        connected: true, exhaustedUntil: null
      });
    });
    return { forces: forces, queue: [], log: [], seq: 0, now: now || Date.now() };
  }

  function renewAt(force, now) {
    var d = new Date(now);
    if (force.renew === 'daily') { d.setHours(24, 0, 0, 0); return d.getTime(); }
    if (force.renew === 'weekly') { d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7 || 7)); d.setHours(0, 0, 0, 0); return d.getTime(); }
    if (force.renew === 'monthly') { return new Date(d.getFullYear(), d.getMonth() + 1, 1).getTime(); }
    return null; // once: never renews
  }

  function isAvailable(state, force, job) {
    if (!force.connected) return false;
    if (force.exhaustedUntil && state.now < force.exhaustedUntil) return false;
    return force.used + costFor(job, force) <= force.capacity;
  }

  function pickForce(state, job) {
    // Real jobs may restrict to the powers actually plugged in (e.g.
    // transcription: Deepgram/AssemblyAI only, never a demo stand-in).
    var ids = job.allowedForces || ORDER[job.type] || [];
    for (var i = 0; i < ids.length; i++) {
      var f = state.forces[ids[i]];
      if (f && isAvailable(state, f, job)) return f;
    }
    return null;
  }

  function enqueue(state, job) {
    job.id = 'job-' + (++state.seq);
    job.status = 'waiting'; job.forceId = null; job.attempts = 0; job.progress = 0;
    state.queue.push(job);
    return job;
  }

  /* Try to start a waiting job. Returns events so the UI can show the swap:
     {type:'started'|'swapped'|'manual-package'|'no-force', ...} */
  function dispatch(state, job) {
    var events = [];
    var tried = [];
    while (true) {
      var force = pickForce(state, job);
      if (!force) {
        job.status = 'waiting'; job.forceId = null;
        events.push({ type: 'no-force', jobId: job.id, tried: tried });
        return events;
      }
      if (job.lastForceId && job.lastForceId !== force.id) {
        events.push({ type: 'swapped', jobId: job.id, from: job.lastForceId, to: force.id });
      }
      job.forceId = force.id; job.lastForceId = force.id; job.attempts++;
      if (force.mode === 'manual') {
        job.status = 'manual-package';
        events.push({ type: 'manual-package', jobId: job.id, forceId: force.id });
      } else {
        job.status = 'running';
        events.push({ type: 'started', jobId: job.id, forceId: force.id });
      }
      return events;
    }
  }

  /* Finish a running/manual job: consume quota. If consumption crosses the
     limit (API said 429), mark exhausted until renewal and requeue the job
     so it swaps to the next force — the scene is never lost. */
  function complete(state, job, opts) {
    opts = opts || {};
    var force = state.forces[job.forceId];
    var events = [];
    if (opts.rateLimited) {
      force.used = force.capacity;
      force.exhaustedUntil = renewAt(force, state.now);
      job.status = 'waiting'; job.forceId = null; job.progress = 0;
      events.push({ type: 'exhausted', forceId: force.id, until: force.exhaustedUntil });
      events.push({ type: 'requeued', jobId: job.id });
      return events.concat(dispatch(state, job));
    }
    force.used = Math.min(force.capacity, force.used + (opts.cost != null ? opts.cost : costFor(job, force)));
    if (force.used >= force.capacity) {
      force.exhaustedUntil = renewAt(force, state.now);
      events.push({ type: 'exhausted', forceId: force.id, until: force.exhaustedUntil });
    }
    job.status = 'done'; job.progress = 100;
    events.push({ type: 'done', jobId: job.id, forceId: force.id });
    return events;
  }

  function fail(state, job) {
    job.status = 'waiting'; job.forceId = null; job.progress = 0;
    return [{ type: 'requeued', jobId: job.id }].concat(dispatch(state, job));
  }

  /* Advance time: renew forces whose window passed. */
  function tick(state, now) {
    state.now = now;
    var renewed = [];
    Object.values(state.forces).forEach(function (f) {
      if (f.exhaustedUntil && now >= f.exhaustedUntil) {
        f.used = 0; f.exhaustedUntil = null; renewed.push(f.id);
      }
    });
    return renewed;
  }

  return { CATALOG: CATALOG, ORDER: ORDER, createState: createState, pickForce: pickForce,
           enqueue: enqueue, dispatch: dispatch, complete: complete, fail: fail,
           tick: tick, costFor: costFor, renewAt: renewAt };
});
