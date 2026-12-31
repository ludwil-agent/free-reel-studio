const assert = require('assert');
const T = require('../transcription.js');
const R = require('../router.js');
let n = 0; const ok = (c, m) => { assert(c, m); n++; };

function res(status, body) {
  return { ok: status >= 200 && status < 300, status,
           text: async () => (typeof body === 'string' ? body : JSON.stringify(body)) };
}
const audio = new Uint8Array([1, 2, 3]);

(async () => {
  // limit classification: 429/402/insufficient = limit; 401 wrong key != limit
  ok(T.isLimitError(429, '') && T.isLimitError(402, ''), '429/402 are limit');
  ok(T.isLimitError(403, 'Insufficient funds'), 'insufficient funds is limit');
  ok(!T.isLimitError(401, 'Invalid credentials'), '401 wrong key is not limit');

  // Deepgram success: Token auth header, transcript + duration parsed
  let seen = null;
  const dgFetch = async (url, opts) => { seen = { url, opts };
    return res(200, { metadata: { duration: 12.5 },
      results: { channels: [{ detected_language: 'pt', alternatives: [{ transcript: 'Olá, mundo.' }] }] } }); };
  let r = await T.transcribeDeepgram({ apiKey: 'k-dg', audio, contentType: 'audio/wav', fetchImpl: dgFetch });
  ok(r.text === 'Olá, mundo.' && r.duration === 12.5 && r.provider === 'deepgram', 'deepgram parses transcript');
  ok(seen.opts.headers.Authorization === 'Token k-dg' && seen.url.includes('detect_language=true'), 'deepgram Token auth + auto language');

  // AssemblyAI success: upload raw -> submit -> poll completed, raw-key auth
  const calls = [];
  const aaiFetch = async (url, opts) => { calls.push({ url, opts });
    if (url.endsWith('/v2/upload')) return res(200, { upload_url: 'https://cdn.example/a.wav' });
    if (url.endsWith('/v2/transcript')) return res(200, { id: 't1', status: 'queued' });
    return res(200, { status: 'completed', text: 'Hello world.', audio_duration: 9, language_code: 'en' }); };
  r = await T.transcribeAssemblyAI({ apiKey: 'k-aai', audio, fetchImpl: aaiFetch, sleep: async () => {} });
  ok(r.text === 'Hello world.' && r.provider === 'assemblyai', 'assemblyai upload/submit/poll works');
  ok(calls[0].opts.headers.Authorization === 'k-aai', 'assemblyai raw key, no Bearer');
  ok(JSON.parse(calls[1].opts.body).language_detection === true, 'assemblyai auto language detection');

  // Swap: Deepgram 429 (limit) -> AssemblyAI completes; events show the swap
  const events = [];
  const swapFetch = async (url, opts) => {
    if (url.includes('deepgram')) return res(429, { err_msg: 'Rate limit exceeded' });
    return aaiFetch(url, opts);
  };
  r = await T.transcribeWithSwap({ keys: { deepgram: 'k1', assemblyai: 'k2' }, audio,
    fetchImpl: swapFetch, sleep: async () => {}, onEvent: e => events.push(e.type + ':' + (e.provider || e.to)) });
  ok(r.provider === 'assemblyai' && r.text === 'Hello world.', 'swap Deepgram limit -> AssemblyAI done');
  ok(events.includes('exhausted:deepgram') && events.includes('swapped:assemblyai'), 'exhausted + swapped events fired');

  // Order: Deepgram first when both connected and healthy
  r = await T.transcribeWithSwap({ keys: { assemblyai: 'k2', deepgram: 'k1' }, audio,
    fetchImpl: async (url, o) => url.includes('deepgram') ? dgFetch(url, o) : aaiFetch(url, o), sleep: async () => {} });
  ok(r.provider === 'deepgram', 'order is Deepgram first');

  // Only AssemblyAI connected: uses it, no Deepgram attempt
  let dgTried = false;
  r = await T.transcribeWithSwap({ keys: { assemblyai: 'k2' }, audio,
    fetchImpl: async (url, o) => { if (url.includes('deepgram')) dgTried = true; return aaiFetch(url, o); },
    sleep: async () => {} });
  ok(r.provider === 'assemblyai' && !dgTried, 'only connected power is used');

  // No key: NO_KEY asking to connect both, in order
  let err = null;
  try { await T.transcribeWithSwap({ keys: {}, audio, fetchImpl: dgFetch }); } catch (e) { err = e; }
  ok(err && err.code === 'NO_KEY' && err.needsConnection.join() === 'deepgram,assemblyai',
     'no key -> guided connection needed');

  // Both fail on limit: error surfaces, unconnected list empty, scene kept by caller
  err = null;
  try { await T.transcribeWithSwap({ keys: { deepgram: 'k1', assemblyai: 'k2' }, audio,
    fetchImpl: async () => res(402, 'Insufficient funds'), sleep: async () => {} }); } catch (e) { err = e; }
  ok(err && err.limit && err.allErrors.length === 2, 'both exhausted -> limit error with both attempts');

  // Router integration: real transcription job only picks allowed forces,
  // rate-limit completion exhausts Deepgram and requeues onto AssemblyAI
  const s = R.createState(Date.UTC(2026, 11, 31, 22, 0));
  s.forces.deepgram.connected = true; s.forces.assemblyai.connected = true;
  const j = R.enqueue(s, { type: 'transcription', sceneId: 's1', allowedForces: ['deepgram', 'assemblyai'] });
  R.dispatch(s, j);
  ok(j.forceId === 'deepgram', 'router starts real transcription on Deepgram');
  const ev = R.complete(s, j, { rateLimited: true });
  ok(j.forceId === 'assemblyai' && ev.some(e => e.type === 'requeued'), 'router swaps to AssemblyAI, job not lost');
  R.complete(s, j, { cost: 0.02 });
  ok(j.status === 'done' && s.forces.assemblyai.used > 1, 'real cost counted on AssemblyAI');

  // Router: allowedForces never falls back to a demo power
  const s2 = R.createState(Date.now());
  s2.forces.deepgram.connected = false; s2.forces.assemblyai.connected = false;
  const j2 = R.enqueue(s2, { type: 'transcription', sceneId: 's1', allowedForces: ['deepgram', 'assemblyai'] });
  R.dispatch(s2, j2);
  ok(j2.status === 'waiting' && !j2.forceId, 'no real power connected -> waits, no demo fake');

  console.log(n + '/' + n + ' transcription tests passed');
})().catch(e => { console.error(e); process.exit(1); });
