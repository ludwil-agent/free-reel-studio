/* FreeReel Studio — real transcription client (Deepgram + AssemblyAI).
   The person's OWN API key comes from their encrypted vault in the browser
   and is sent only to that provider's official API. No key is ever baked
   into this code or the repository. Order: Deepgram -> AssemblyAI; a
   limit/quota error marks that power exhausted and swaps to the next. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.FreeReelTranscribe = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var ORDER = ['deepgram', 'assemblyai'];
  var NAMES = { deepgram: 'Deepgram', assemblyai: 'AssemblyAI' };

  function TranscribeError(message, opts) {
    opts = opts || {};
    var e = new Error(message);
    e.provider = opts.provider || null;
    e.status = opts.status || null;
    e.limit = !!opts.limit;
    e.code = opts.code || null;
    e.needsConnection = opts.needsConnection || null;
    return e;
  }

  /* Limit/quota detection: 429/402, or a body that says the money/quota ran
     out. A 401 (wrong key) is NOT a limit — it must not burn the power. */
  function isLimitError(status, bodyText) {
    if (status === 429 || status === 402) return true;
    var b = String(bodyText || '').toLowerCase();
    return /insufficient|quota|out of credit|no credit|balance|limit exceeded|rate limit|payment required/.test(b);
  }

  async function readBody(res) {
    try { return await res.text(); } catch (e) { return ''; }
  }
  function parseJson(text) { try { return JSON.parse(text); } catch (e) { return null; } }

  async function httpError(provider, res) {
    var body = await readBody(res);
    var json = parseJson(body);
    var msg = (json && (json.err_msg || json.error || json.message)) || body.slice(0, 200) || ('HTTP ' + res.status);
    return TranscribeError(NAMES[provider] + ': ' + msg, {
      provider: provider, status: res.status, limit: isLimitError(res.status, body)
    });
  }

  /* Deepgram pre-recorded: POST /v1/listen, Authorization: Token <key>,
     raw audio bytes as body. CORS preflight from the GitHub Pages origin
     was verified 31/12/2026 (allow-origin echoed, authorization allowed). */
  async function transcribeDeepgram(opts) {
    var fetchImpl = opts.fetchImpl || fetch;
    var params = new URLSearchParams({ model: 'nova-2', smart_format: 'true', punctuate: 'true' });
    if (opts.language && opts.language !== 'auto') params.set('language', opts.language);
    else params.set('detect_language', 'true');
    var res = await fetchImpl('https://api.deepgram.com/v1/listen?' + params.toString(), {
      method: 'POST',
      headers: {
        'Authorization': 'Token ' + opts.apiKey,
        'Content-Type': opts.contentType || 'audio/mpeg'
      },
      body: opts.audio
    });
    if (!res.ok) throw await httpError('deepgram', res);
    var json = parseJson(await readBody(res)) || {};
    var alt = (((json.results || {}).channels || [])[0] || {}).alternatives;
    var text = alt && alt[0] ? (alt[0].transcript || '') : '';
    return {
      provider: 'deepgram', text: text,
      duration: (json.metadata && json.metadata.duration) || null,
      language: (((json.results || {}).channels || [])[0] || {}).detected_language || opts.language || 'auto'
    };
  }

  /* AssemblyAI pre-recorded: POST /v2/upload (raw bytes) -> upload_url,
     POST /v2/transcript -> id, poll GET /v2/transcript/{id}.
     Authorization is the raw key, no Bearer prefix. CORS allow-origin *
     verified 31/12/2026. */
  async function transcribeAssemblyAI(opts) {
    var fetchImpl = opts.fetchImpl || fetch;
    var sleep = opts.sleep || function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
    var headers = { 'Authorization': opts.apiKey };
    var up = await fetchImpl('https://api.assemblyai.com/v2/upload', {
      method: 'POST', headers: headers, body: opts.audio
    });
    if (!up.ok) throw await httpError('assemblyai', up);
    var uploadUrl = (parseJson(await readBody(up)) || {}).upload_url;
    if (!uploadUrl) throw TranscribeError('AssemblyAI: upload returned no upload_url', { provider: 'assemblyai' });

    var payload = { audio_url: uploadUrl, punctuate: true, format_text: true };
    if (opts.language && opts.language !== 'auto') payload.language_code = opts.language;
    else payload.language_detection = true;
    var sub = await fetchImpl('https://api.assemblyai.com/v2/transcript', {
      method: 'POST',
      headers: Object.assign({ 'Content-Type': 'application/json' }, headers),
      body: JSON.stringify(payload)
    });
    if (!sub.ok) throw await httpError('assemblyai', sub);
    var id = (parseJson(await readBody(sub)) || {}).id;
    if (!id) throw TranscribeError('AssemblyAI: submit returned no transcript id', { provider: 'assemblyai' });

    var maxPolls = opts.maxPolls || 120; // ~6 min at 3s
    for (var i = 0; i < maxPolls; i++) {
      await sleep(opts.pollMs || 3000);
      var res = await fetchImpl('https://api.assemblyai.com/v2/transcript/' + encodeURIComponent(id), { headers: headers });
      if (!res.ok) throw await httpError('assemblyai', res);
      var json = parseJson(await readBody(res)) || {};
      if (opts.onStatus) opts.onStatus(json.status);
      if (json.status === 'completed') {
        return {
          provider: 'assemblyai', text: json.text || '',
          duration: json.audio_duration || null,
          language: json.language_code || opts.language || 'auto'
        };
      }
      if (json.status === 'error') {
        var msg = json.error || 'transcription failed';
        throw TranscribeError('AssemblyAI: ' + msg, {
          provider: 'assemblyai', limit: isLimitError(null, msg)
        });
      }
    }
    throw TranscribeError('AssemblyAI: timed out waiting for transcript', { provider: 'assemblyai' });
  }

  var CLIENTS = { deepgram: transcribeDeepgram, assemblyai: transcribeAssemblyAI };

  /* Orchestration with the automatic swap. keys: {deepgram, assemblyai}
     (only the ones the person connected in their vault). onEvent receives
     {type:'started'|'exhausted'|'swapped'|'failed'|'done', provider, ...}
     so the UI/router can show and record the swap. */
  async function transcribeWithSwap(opts) {
    var keys = opts.keys || {};
    var available = ORDER.filter(function (id) { return !!keys[id]; });
    if (!available.length) {
      throw TranscribeError('No transcription power connected yet', {
        code: 'NO_KEY', needsConnection: ORDER.slice()
      });
    }
    var errors = [];
    var lastTried = null;
    for (var i = 0; i < available.length; i++) {
      var id = available[i];
      if (lastTried && opts.onEvent) opts.onEvent({ type: 'swapped', from: lastTried, to: id });
      if (opts.onEvent) opts.onEvent({ type: 'started', provider: id });
      try {
        var result = await CLIENTS[id](Object.assign({}, opts, { apiKey: keys[id] }));
        if (opts.onEvent) opts.onEvent({ type: 'done', provider: id, result: result });
        return result;
      } catch (e) {
        errors.push(e);
        lastTried = id;
        if (opts.onEvent) {
          opts.onEvent({ type: e.limit ? 'exhausted' : 'failed', provider: id, error: e });
        }
        // limit or any failure: try the next connected power, scene not lost
      }
    }
    var last = errors[errors.length - 1];
    last.allErrors = errors;
    last.needsConnection = ORDER.filter(function (id2) { return !keys[id2]; });
    throw last;
  }

  return {
    ORDER: ORDER, NAMES: NAMES, isLimitError: isLimitError,
    transcribeDeepgram: transcribeDeepgram,
    transcribeAssemblyAI: transcribeAssemblyAI,
    transcribeWithSwap: transcribeWithSwap,
    TranscribeError: TranscribeError
  };
});
