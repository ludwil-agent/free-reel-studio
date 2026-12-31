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

  var CATALOG = [
    // video
    { id: 'zerogpu', name: 'Hugging Face ZeroGPU', types: ['video', 'image'], mode: 'api', unit: 'min', demoCapacity: 5, demoUsed: 4, renew: 'daily', realLimit: '5 min/day free (RTX PRO 6000)', site: 'https://huggingface.co/settings/tokens' },
    { id: 'modal', name: 'Modal', types: ['video', 'image', 'code'], mode: 'api', unit: 'USD', demoCapacity: 30, demoUsed: 26, renew: 'monthly', realLimit: 'US$ 30/month compute (~55h T4), card on file', site: 'https://modal.com/settings/tokens' },
    { id: 'kaggle', name: 'Kaggle (Google)', types: ['video', 'image'], mode: 'manual', unit: 'GPU h', demoCapacity: 30, demoUsed: 12, renew: 'weekly', realLimit: '~30h GPU/week + 20h TPU/week, 2× NVIDIA T4', site: 'https://www.kaggle.com/settings' },
    { id: 'colab', name: 'Google Colab (free)', types: ['video', 'image'], mode: 'manual', unit: 'session', demoCapacity: 3, demoUsed: 0, renew: 'daily', realLimit: 'T4 when available, quota not published', site: 'https://colab.research.google.com' },
    { id: 'flow', name: 'Google Flow (Veo)', types: ['video', 'image'], mode: 'manual', unit: 'clips', demoCapacity: 5, demoUsed: 2, renew: 'daily', realLimit: '~5 Veo Lite clips/day + Nano Banana images', site: 'https://labs.google/flow' },
    // image / text shared
    { id: 'cloudflare', name: 'Cloudflare Workers AI', types: ['image', 'text', 'transcription'], mode: 'api', unit: 'neurons', demoCapacity: 10000, demoUsed: 8200, renew: 'daily', realLimit: '10,000 neurons/day', site: 'https://dash.cloudflare.com/profile/api-tokens' },
    // voice
    { id: 'elevenlabs', name: 'ElevenLabs', types: ['voice'], mode: 'api', unit: 'credits', demoCapacity: 10000, demoUsed: 9200, renew: 'monthly', realLimit: '10,000 credits/month (~10 min voice)', site: 'https://elevenlabs.io/app/settings/api-keys' },
    { id: 'gemini', name: 'Gemini API (Google)', types: ['voice', 'text'], mode: 'api', unit: 'req', demoCapacity: 10, demoUsed: 3, renew: 'daily', realLimit: 'TTS ~10 req/day; Flash-Lite text ~500/day', site: 'https://aistudio.google.com/apikey' },
    // transcription
    { id: 'deepgram', name: 'Deepgram', types: ['transcription', 'voice'], mode: 'api', unit: 'USD', demoCapacity: 200, demoUsed: 4, renew: 'once', realLimit: 'US$ 200 credit, never expires', site: 'https://console.deepgram.com' },
    { id: 'assemblyai', name: 'AssemblyAI', types: ['transcription'], mode: 'api', unit: 'USD', demoCapacity: 50, demoUsed: 1, renew: 'once', realLimit: 'US$ 50 credit', site: 'https://www.assemblyai.com/app' },
    { id: 'groq', name: 'Groq', types: ['transcription', 'text'], mode: 'api', unit: 'req', demoCapacity: 100, demoUsed: 90, renew: 'daily', realLimit: 'Whisper + fast LLM, daily free quota', site: 'https://console.groq.com/keys' },
    // text
    { id: 'nvidia-nim', name: 'NVIDIA NIM', types: ['text'], mode: 'api', unit: 'req/min', demoCapacity: 40, demoUsed: 5, renew: 'daily', realLimit: 'Free prototyping, ~40 req/min (trial terms)', site: 'https://build.nvidia.com' },
    { id: 'openrouter', name: 'OpenRouter :free', types: ['text'], mode: 'api', unit: 'req', demoCapacity: 50, demoUsed: 12, renew: 'daily', realLimit: '50 free req/day', site: 'https://openrouter.ai/keys' },
    // code / assembly
    { id: 'daytona', name: 'Daytona', types: ['code'], mode: 'api', unit: 'USD', demoCapacity: 100, demoUsed: 2, renew: 'once', realLimit: 'US$ 100 credit', site: 'https://app.daytona.io' },
    { id: 'e2b', name: 'E2B', types: ['code'], mode: 'api', unit: 'USD', demoCapacity: 100, demoUsed: 0, renew: 'once', realLimit: 'US$ 100 credit', site: 'https://e2b.dev/dashboard' }
  ];

  // Ordered preference per job type: automatic API forces first (they swap
  // alone), manual notebook/site forces last (package + person presses run).
  var ORDER = {
    video: ['zerogpu', 'modal', 'kaggle', 'colab', 'flow'],
    image: ['zerogpu', 'cloudflare', 'modal', 'flow', 'kaggle'],
    voice: ['elevenlabs', 'gemini', 'deepgram'],
    transcription: ['deepgram', 'assemblyai', 'groq', 'cloudflare'],
    text: ['groq', 'nvidia-nim', 'cloudflare', 'openrouter', 'gemini'],
    code: ['modal', 'daytona', 'e2b']
  };

  // Demo cost of one job per type, in each force's own unit (scaled).
  var JOB_COST = { video: 2, image: 1, voice: 900, transcription: 1, text: 8, code: 2 };
  function costFor(job, force) {
    if (force.id === 'cloudflare') return job.type === 'image' ? 1500 : 900;
    if (force.id === 'modal') return 3;
    if (force.id === 'kaggle') return 4;
    if (force.id === 'flow') return 1;
    if (force.id === 'gemini') return job.type === 'voice' ? 2 : 5;
    if (force.id === 'deepgram' || force.id === 'assemblyai') return 1;
    if (force.id === 'daytona' || force.id === 'e2b') return 2;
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
