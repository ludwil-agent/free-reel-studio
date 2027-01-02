const assert = require('assert');
const R = require('../router.js');
let n = 0; const ok = (c, m) => { assert(c, m); n++; };

// order per type: API first, manual last for video
let s = R.createState(Date.UTC(2026, 11, 31, 22, 0));
let j = R.enqueue(s, { type: 'video', sceneId: 's1' });
let ev = R.dispatch(s, j);
// ZeroGPU demo: used 4/5, video cost 2 -> not enough, swaps to Modal
ok(j.forceId === 'modal' && j.status === 'running', 'video skips near-limit ZeroGPU to Modal');

// rate limit: exhausted + requeued + swapped to next (manual Dreamina package)
ev = R.complete(s, j, { rateLimited: true });
ok(s.forces.modal.exhaustedUntil > s.now, 'modal marked exhausted until renewal');
ok(ev.some(e => e.type === 'requeued'), 'job requeued, scene not lost');
ok(j.forceId === 'dreamina' && j.status === 'manual-package', 'swapped to manual Dreamina package');
ok(ev.some(e => e.type === 'swapped' && e.from === 'modal' && e.to === 'dreamina'), 'swap event visible');

// manual completion consumes quota and finishes
ev = R.complete(s, j);
ok(j.status === 'done' && s.forces.dreamina.used === 55, 'manual job done, quota consumed');

// text order + swap on limit
s = R.createState(Date.UTC(2026, 11, 31, 22, 0));
j = R.enqueue(s, { type: 'text', sceneId: 's1' }); R.dispatch(s, j);
ok(j.forceId === 'groq', 'text starts on Groq');
R.complete(s, j, { rateLimited: true });
ok(j.forceId === 'glm-flash' && j.status === 'running', 'text swaps Groq -> GLM Flash');

// voice: ElevenLabs near limit (9200+900>10000) -> Gemini
s = R.createState(Date.UTC(2026, 11, 31, 22, 0));
j = R.enqueue(s, { type: 'voice', sceneId: 's1' }); R.dispatch(s, j);
ok(j.forceId === 'gemini', 'voice skips near-limit ElevenLabs to Gemini');

// fail requeues without losing the job
ev = R.fail(s, j);
ok(j.status === 'running' && s.queue.includes(j), 'failed job requeued and redispatched');

// no force available: stays waiting
s = R.createState(Date.UTC(2026, 11, 31, 22, 0));
Object.values(s.forces).forEach(f => { f.used = f.capacity; });
j = R.enqueue(s, { type: 'video', sceneId: 's1' }); ev = R.dispatch(s, j);
ok(j.status === 'waiting' && ev.some(e => e.type === 'no-force'), 'all exhausted -> waits, not lost');

// renewal: daily force resets after midnight
s = R.createState(new Date(2026, 11, 31, 22, 0).getTime());
s.forces.groq.used = s.forces.groq.capacity;
s.forces.groq.exhaustedUntil = R.renewAt(s.forces.groq, s.now);
const renewed = R.tick(s, new Date(2027, 0, 1, 0, 1).getTime());
ok(renewed.includes('groq') && s.forces.groq.used === 0, 'daily quota renews');

// disconnected force is skipped
s = R.createState(Date.now());
s.forces.deepgram.connected = false;
j = R.enqueue(s, { type: 'transcription', sceneId: 's1' }); R.dispatch(s, j);
ok(j.forceId === 'assemblyai', 'disconnected Deepgram skipped to AssemblyAI');

// catalog: every force shows how much free power it has, EN and PT
ok(R.CATALOG.length === 32, 'catalog has 32 powers');
ok(R.CATALOG.every(f => f.freePower && f.freePower.en.length > 20 && f.freePower.pt.length > 20),
   'every force shows its free power in EN and PT');
ok(R.CATALOG.every(f => f.lastChecked === '2026-12-31'),
   'every power card carries the real last-checked date');
ok(new Set(R.CATALOG.map(f => f.id)).size === R.CATALOG.length, 'no duplicated force');
// new forces from the 31/12/2026 research are in the queue
['kling','dreamina','pixverse','vidu','qwen-api','glm-flash','siliconflow','fish-audio',
 'ace-step','cosyvoice','sensevoice','qwen-image','hunyuanvideo','wan','minimax-audio']
  .forEach(id => ok(R.CATALOG.some(f => f.id === id), 'force present: ' + id));
// music starts on the open ACE-Step package (no quota, no watermark)
s = R.createState(Date.now());
j = R.enqueue(s, { type: 'music', sceneId: 's1' }); R.dispatch(s, j);
ok(j.forceId === 'ace-step' && j.status === 'manual-package', 'music starts on open ACE-Step');
// open models are manual packages, never fake API
ok(R.CATALOG.filter(f => f.open).every(f => f.mode === 'manual'), 'open models are manual packages');

console.log(n + '/' + n + ' router tests passed');
