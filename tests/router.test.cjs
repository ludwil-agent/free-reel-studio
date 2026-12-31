const assert = require('assert');
const R = require('../router.js');
let n = 0; const ok = (c, m) => { assert(c, m); n++; };

// order per type: API first, manual last for video
let s = R.createState(Date.UTC(2026, 11, 31, 22, 0));
let j = R.enqueue(s, { type: 'video', sceneId: 's1' });
let ev = R.dispatch(s, j);
// ZeroGPU demo: used 4/5, video cost 2 -> not enough, swaps to Modal
ok(j.forceId === 'modal' && j.status === 'running', 'video skips near-limit ZeroGPU to Modal');

// rate limit: exhausted + requeued + swapped to next (manual Kaggle package)
ev = R.complete(s, j, { rateLimited: true });
ok(s.forces.modal.exhaustedUntil > s.now, 'modal marked exhausted until renewal');
ok(ev.some(e => e.type === 'requeued'), 'job requeued, scene not lost');
ok(j.forceId === 'kaggle' && j.status === 'manual-package', 'swapped to manual Kaggle package');
ok(ev.some(e => e.type === 'swapped' && e.from === 'modal' && e.to === 'kaggle'), 'swap event visible');

// manual completion consumes quota and finishes
ev = R.complete(s, j);
ok(j.status === 'done' && s.forces.kaggle.used === 16, 'manual job done, quota consumed');

// text order + swap on limit
s = R.createState(Date.UTC(2026, 11, 31, 22, 0));
j = R.enqueue(s, { type: 'text', sceneId: 's1' }); R.dispatch(s, j);
ok(j.forceId === 'groq', 'text starts on Groq');
R.complete(s, j, { rateLimited: true });
ok(j.forceId === 'nvidia-nim' && j.status === 'running', 'text swaps Groq -> NVIDIA NIM');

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

console.log(n + '/' + n + ' router tests passed');
