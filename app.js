'use strict';
const R = window.FreeReelRouter;
const $ = s => document.querySelector(s);

const I18N = {
  en: { tagline:'Free anime cinema, powered by free compute', demoBadge:'PROTOTYPE · real transcription, demo powers', support:'💚 Support the creator', signIn:'Sign in',
    episode:'Episode', scene:'Scene', queue:'Job queue', activity:'Power activity',
    demoNote:'Transcription is REAL now: connect your own Deepgram or AssemblyAI key (Connect tab), upload scene audio and transcribe with your free credits — if one runs out, it swaps to the other automatically. Video/image/voice/script powers are still labeled demo simulation; no real video is generated yet.',
    tabPrompt:'Prompt', tabPowers:'Powers', tabConnect:'Connect', sceneTitle:'Scene title',
    story:'Story / prompt (write as much as you want)', firstImage:'First image (starting frame)', uploadFirst:'⬆ Upload first image',
    refImages:'Reference images (characters, places, style)', uploadRefs:'⬆ Upload references',
    genVideo:'Generate video', genImage:'Generate image', genVoice:'Voice', genMusic:'Music', genTranscription:'Transcribe', genText:'Script help', genAll:'Run whole scene',
    powersHint:'When one power runs out, the job swaps to the next automatically — you never stop working.',
    connectHint:'Connect each power in about 1 minute, guided step by step. We never ask for or store your password on other platforms — you sign in on the official site and paste only your own API key into your encrypted vault.',
    vault:'Your key vault', vaultHint:'Keys are encrypted on this device with your vault passphrase (AES-GCM). Never plain text, never sent anywhere in this prototype.',
    welcome:'Welcome to FreeReel Studio', loginHint:'Prototype sign-in: local demo entry, no real authentication yet. In the real version you will sign in with Google or e-mail, and each person connects their own free powers.',
    google:'Continue with Google (demo)', yourName:'Your name', enter:'Enter studio', close:'Close',
    openOfficial:'Open official site ↗', pasteKey:'Paste your API key (goes to your encrypted vault)', saveConnect:'Save & connect',
    builtWith:'designed & directed by Wilson, built with AI assistance',
    ready:'Ready', running:'Running', waiting:'Waiting', done:'Done', manualPkg:'Package ready — press run there',
    connected:'Connected', exhausted:'Out until renewal', manual:'Manual', notConnected:'Not connected', connect:'Connect', reconnect:'Reconnect',
    unlock:'Unlock vault', createVault:'Create vault', vaultOpen:'Vault open 🔓', vaultLocked:'Vault locked 🔒', setPass:'Set a vault passphrase first',
    swapped:(a,b)=>`⚡ Power ran out: ${a} → swapped to ${b}`, started:(j,f)=>`▶ ${j} started on ${f}`,
    finished:(j,f)=>`✅ ${j} done on ${f} (demo)`, pkg:(j,f)=>`📦 ${j}: package ready for ${f} — open it, press run, result returns here`,
    noForce:j=>`⏳ ${j} waiting: every power for this type is out or not connected`,
    manualDone:'I ran it — attach result (demo)', jobNames:{video:'Video',image:'Image',voice:'Voice',music:'Music',transcription:'Transcription',text:'Script',code:'Assembly'},
    wizardApi:f=>[`Open the official ${f} site and sign in with your own Google/e-mail (free).`,`Create an API key in the official panel.`,`Copy the key and paste it below — it goes only into your encrypted vault.`,`Done: FreeReel can now call this power and swap automatically when its free limit ends.`],
    wizardOpen:f=>[`This is an open model: no credits, no watermark. It runs on Kaggle\u2019s free GPU (~30h/week).`,`FreeReel prepares the package (prompt, references, notebook).`,`You press run on Kaggle and the result returns to the scene here.`,`No password is ever asked or stored.`],
    wizardManual:f=>[`Open the official ${f} site and sign in with your own Google/e-mail (free).`,`This power has no free API, so FreeReel prepares the package (prompt, references, notebook).`,`You press run/generate there and the result returns to the scene here.`,`No password is ever asked or stored.`],
    sceneAudio:'Scene audio (for real transcription)', uploadAudio:'⬆ Upload audio', audioLang:'Audio language',
    transcript:'Transcript (real)', groupReal:'✅ Real now — connect your key', groupApi:'🔌 Ready to connect (guided)',
    groupManual:'📦 Manual package — you press run there', groupOpen:'🧩 Open model on Kaggle — no quota, no watermark', freePowerLabel:'Free power:', lastCheckedLabel:'Last checked',
    morePowers:'More powers join little by little: we research, then connect one by one. The queue above is everything usable today.',
    realConnected:'REAL · connected', keySaved:'Key saved — unlock vault', removeKey:'Remove',
    needAudio:'⬆ Upload the scene audio first, then press Transcribe.',
    needKey:'🔌 Connect Deepgram or AssemblyAI first (1 minute, guided) — opening Connect for you.',
    audioReady:(n)=>`🎵 Audio ready: ${n}`,
    transcriptDone:(f)=>`📝 Real transcript ready via ${f} — saved on the scene.`,
    transcriptFailed:(m)=>`⚠️ Transcription did not finish: ${m}. The scene is kept — connect the other power or try again.`,
    wizardReal:f=>[`Open the official ${f} site and sign in with your own Google/e-mail (free).`,`In the official panel, open API Keys and create a key.`,`Copy the key and paste it below — it goes only into your encrypted vault on this device, never to our server or GitHub.`,`Done: transcription runs for real with your free credits, swapping automatically if this power runs out.`],
    newScene:'New scene', scenePromptPh:'Describe the scene, camera, dialogue, mood… as long as you want.' },
  pt: { tagline:'Cinema de anime grátis, movido a forças gratuitas', demoBadge:'PROTÓTIPO · transcrição real, demais forças demo', support:'💚 Apoie o criador', signIn:'Entrar',
    episode:'Episódio', scene:'Cena', queue:'Fila de trabalhos', activity:'Atividade das forças',
    demoNote:'A transcrição já é REAL: conecte sua própria chave Deepgram ou AssemblyAI (aba Conectar), suba o áudio da cena e transcreva com seus créditos gratuitos — se uma força acabar, pula para a outra automaticamente. Vídeo/imagem/voz/roteiro continuam demonstração rotulada; nenhum vídeo de verdade é gerado ainda.',
    tabPrompt:'Prompt', tabPowers:'Forças', tabConnect:'Conectar', sceneTitle:'Título da cena',
    story:'História / prompt (escreva o quanto quiser)', firstImage:'Primeira imagem (quadro inicial)', uploadFirst:'⬆ Subir primeira imagem',
    refImages:'Imagens de referência (personagens, lugares, estilo)', uploadRefs:'⬆ Subir referências',
    genVideo:'Gerar vídeo', genImage:'Gerar imagem', genVoice:'Voz', genMusic:'Música', genTranscription:'Transcrever', genText:'Ajuda no roteiro', genAll:'Rodar cena inteira',
    powersHint:'Quando uma força acaba, o trabalho pula para a próxima automaticamente — você nunca fica sem trabalhar.',
    connectHint:'Conecte cada força em cerca de 1 minuto, guiado passo a passo. Nunca pedimos nem guardamos sua senha nas outras plataformas — você entra no site oficial e cola só a sua chave de API no seu cofre cifrado.',
    vault:'Seu cofre de chaves', vaultHint:'As chaves são cifradas neste aparelho com a sua senha do cofre (AES-GCM). Nunca em texto puro, nunca enviadas para lugar nenhum neste protótipo.',
    welcome:'Bem-vindo ao FreeReel Studio', loginHint:'Entrada do protótipo: demonstração local, sem autenticação real ainda. Na versão real você entra com Google ou e-mail, e cada pessoa conecta as próprias forças gratuitas.',
    google:'Continuar com Google (demonstração)', yourName:'Seu nome', enter:'Entrar no estúdio', close:'Fechar',
    openOfficial:'Abrir site oficial ↗', pasteKey:'Cole sua chave de API (vai para o seu cofre cifrado)', saveConnect:'Salvar e conectar',
    builtWith:'desenhado e dirigido por Wilson, feito com assistência de IA',
    ready:'Pronto', running:'Rodando', waiting:'Esperando', done:'Pronto', manualPkg:'Pacote pronto — aperte rodar lá',
    connected:'Conectada', exhausted:'Esgotada até renovar', manual:'Manual', notConnected:'Não conectada', connect:'Conectar', reconnect:'Reconectar',
    unlock:'Abrir cofre', createVault:'Criar cofre', vaultOpen:'Cofre aberto 🔓', vaultLocked:'Cofre fechado 🔒', setPass:'Defina primeiro a senha do cofre',
    swapped:(a,b)=>`⚡ Força acabou: ${a} → pulou para ${b}`, started:(j,f)=>`▶ ${j} começou em ${f}`,
    finished:(j,f)=>`✅ ${j} pronto em ${f} (demonstração)`, pkg:(j,f)=>`📦 ${j}: pacote pronto para ${f} — abra, aperte rodar e o resultado volta para cá`,
    noForce:j=>`⏳ ${j} esperando: toda força desse tipo acabou ou não está conectada`,
    manualDone:'Rodei lá — anexar resultado (demonstração)', jobNames:{video:'Vídeo',image:'Imagem',voice:'Voz',music:'Música',transcription:'Transcrição',text:'Roteiro',code:'Montagem'},
    wizardApi:f=>[`Abra o site oficial do ${f} e entre com seu próprio Google/e-mail (grátis).`,`Crie uma chave de API no painel oficial.`,`Copie a chave e cole abaixo — ela vai só para o seu cofre cifrado.`,`Pronto: o FreeReel já pode chamar essa força e trocar automaticamente quando o limite gratuito acabar.`],
    wizardOpen:f=>[`Este é um modelo aberto: sem créditos, sem marca d\u2019água. Ele roda na GPU gratuita do Kaggle (~30h/semana).`,`O FreeReel prepara o pacote (prompt, referências, notebook).`,`Você aperta rodar no Kaggle e o resultado volta para a cena aqui.`,`Nenhuma senha é pedida ou guardada, nunca.`],
    wizardManual:f=>[`Abra o site oficial do ${f} e entre com seu próprio Google/e-mail (grátis).`,`Essa força não tem API gratuita, então o FreeReel prepara o pacote (prompt, referências, notebook).`,`Você aperta rodar/gerar lá e o resultado volta para a cena aqui.`,`Nenhuma senha é pedida ou guardada, nunca.`],
    sceneAudio:'Áudio da cena (para transcrição real)', uploadAudio:'⬆ Subir áudio', audioLang:'Idioma do áudio',
    transcript:'Transcrição (real)', groupReal:'✅ Real agora — conecte sua chave', groupApi:'🔌 Pronta para conectar (guiado)',
    groupManual:'📦 Pacote manual — você aperta rodar lá', groupOpen:'🧩 Modelo aberto no Kaggle — sem cota, sem marca d\u2019água', freePowerLabel:'Força gratuita:', lastCheckedLabel:'Conferido em',
    morePowers:'Mais forças entram aos poucos: a gente pesquisa e conecta uma de cada vez. A filinha acima é tudo que dá para usar hoje.',
    realConnected:'REAL · conectada', keySaved:'Chave salva — abra o cofre', removeKey:'Remover',
    needAudio:'⬆ Suba primeiro o áudio da cena, depois aperte Transcrever.',
    needKey:'🔌 Conecte primeiro o Deepgram ou o AssemblyAI (1 minuto, guiado) — abrindo o Conectar para você.',
    audioReady:(n)=>`🎵 Áudio pronto: ${n}`,
    transcriptDone:(f)=>`📝 Transcrição real pronta via ${f} — salva na cena.`,
    transcriptFailed:(m)=>`⚠️ A transcrição não terminou: ${m}. A cena fica guardada — conecte a outra força ou tente de novo.`,
    wizardReal:f=>[`Abra o site oficial do ${f} e entre com seu próprio Google/e-mail (grátis).`,`No painel oficial, abra API Keys e crie uma chave.`,`Copie a chave e cole abaixo — ela vai só para o seu cofre cifrado neste aparelho, nunca para nosso servidor nem para o GitHub.`,`Pronto: a transcrição roda de verdade com seus créditos gratuitos, trocando automaticamente se essa força acabar.`],
    newScene:'Nova cena', scenePromptPh:'Descreva a cena, câmera, falas, clima… o quanto quiser.' }
};
let lang = localStorage.getItem('freereel-lang') || 'en';
const t = () => I18N[lang];

const COLORS = ['#ffd75e','#5eead4','#f9a8d4','#a5b4fc','#86efac','#fca5a5','#93c5fd'];
const DEFAULT_SCENES = [
  { id:'s1', title:'Opening — sunrise over the city', dur:10, prompt:'A young hero watches the sunrise over a neon city. The camera slowly pushes in as the first light touches the rooftops. Anime cinematic style, hopeful mood, 16:9.', first:null, refs:[] },
  { id:'s2', title:'The workshop', dur:10, prompt:'Inside a cozy workshop, two friends repair a small flying machine while sparks and morning light fill the room. Slow dolly shot, warm colors.', first:null, refs:[] },
  { id:'s3', title:'Chase through the neon streets', dur:10, prompt:'A bicycle courier races through neon streets at dusk, weaving between market stalls as city lights streak past. Dynamic camera, speed lines, playful energy.', first:null, refs:[] },
  { id:'s4', title:'Title card', dur:10, prompt:'Your anime title appears over the sunrise city. Particles of light drift upward, music swells, then fade to white.', first:null, refs:[] }
];
let scenes;
try { scenes = JSON.parse(localStorage.getItem('freereel-scenes') || 'null'); } catch(e) { scenes = null; }
// Replace only the untouched example scenes from the first prototype with
// neutral examples; scenes a person edited or added are preserved.
const OLD_EXAMPLE_TITLE_HASHES = [516481895, 2594867210, 2657689536, 2934180381];
const titleHash = value => { let hash = 0x811c9dc5;
  for (let i = 0; i < value.length; i++) { hash ^= value.charCodeAt(i); hash = Math.imul(hash, 0x01000193) >>> 0; }
  return hash; };
if (!Array.isArray(scenes) || !scenes.length ||
    (scenes.length === OLD_EXAMPLE_TITLE_HASHES.length &&
     scenes.every((s, i) => s.id === 's' + (i + 1) && titleHash(String(s.title || '')) === OLD_EXAMPLE_TITLE_HASHES[i] &&
       !s.first && !(s.refs && s.refs.length) && !s.transcript))) {
  scenes = JSON.parse(JSON.stringify(DEFAULT_SCENES));
  try { localStorage.setItem('freereel-scenes', JSON.stringify(scenes)); } catch(e) {}
}
let current = 0;
const state = R.createState(Date.now());
const connectedKeys = new Set(JSON.parse(localStorage.getItem('freereel-connected') || '[]'));
const REAL_POWERS = ['deepgram', 'assemblyai']; // plugged in for real (transcription)
let vaultKeys = {}; // decrypted keys live only in memory while the vault is open
const realUsage = JSON.parse(localStorage.getItem('freereel-real-usage') || '{}');
const sceneAudio = {}; // sceneId -> {blob, name} (memory only, never uploaded anywhere but the chosen API)
Object.values(state.forces).forEach(f => { f.connected = true; }); // demo powers
REAL_POWERS.forEach(id => { const f = state.forces[id];
  f.connected = false; f.used = realUsage[id] || 0; }); // real: only with the person's key

function saveScenes(){ try{ localStorage.setItem('freereel-scenes', JSON.stringify(scenes)); }catch(e){} }
function scene(){ return scenes[current]; }
function log(msg){ const li=document.createElement('li'); li.textContent=msg; const ul=$('#logList'); ul.prepend(li); while(ul.children.length>30) ul.lastChild.remove(); }

function applyLang(){
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(el => { const v=t()[el.dataset.i18n]; if(typeof v==='string') el.textContent=v; });
  $('#scenePrompt').placeholder = t().scenePromptPh;
  $('#vaultBtn').textContent = localStorage.getItem('freereel-vault') ? t().unlock : t().createVault;
  renderAll();
}

/* ---------- rendering ---------- */
function renderScenes(){
  $('#sceneList').innerHTML = scenes.map((s,i)=>`<li class="${i===current?'active':''}" data-i="${i}"><strong>${i+1}. ${escapeHtml(s.title)}</strong><small>${escapeHtml(s.prompt)}</small></li>`).join('');
  document.querySelectorAll('#sceneList li').forEach(li=>li.onclick=()=>selectScene(+li.dataset.i));
  $('#timeline').innerHTML = scenes.map((s,i)=>`<div class="clip ${i===current?'active':''}" data-i="${i}" style="background:${COLORS[i%COLORS.length]};flex-basis:${90+s.dur*8}px">${i+1}. ${escapeHtml(s.title)}<small>${s.dur}s · ${sceneJobs(s.id).filter(j=>j.status==='done').length}/${sceneJobs(s.id).length} ${t().done.toLowerCase()}</small></div>`).join('');
  document.querySelectorAll('.clip').forEach(c=>c.onclick=()=>selectScene(+c.dataset.i));
  $('#duration').textContent = fmt(scenes.reduce((a,s)=>a+s.dur,0));
}
function sceneJobs(id){ return state.queue.filter(j=>j.sceneId===id); }
function fmt(sec){ const m=String(Math.floor(sec/60)).padStart(2,'0'), s=String(sec%60).padStart(2,'0'); return `00:${m}:${s}`; }
function escapeHtml(s){ return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

function renderEditor(){
  const s = scene();
  $('#sceneTitle').value = s.title; $('#scenePrompt').value = s.prompt;
  $('#previewScene').textContent = `${current+1}. ${s.title}`;
  const img = $('#previewImg');
  if(s.first){ img.src=s.first; img.hidden=false; $('#preview').style.visibility='hidden'; }
  else { img.hidden=true; $('#preview').style.visibility='visible'; drawPreview(); }
  $('#firstThumb').innerHTML = s.first ? `<img src="${s.first}" alt="">` : '';
  $('#refThumbs').innerHTML = s.refs.map(r=>`<img src="${r}" alt="">`).join('');
  const au = sceneAudio[s.id];
  $('#audioInfo').textContent = au ? t().audioReady(au.name) : '';
  $('#transcriptBox').hidden = !s.transcript;
  if (s.transcript) { $('#transcriptText').value = s.transcript;
    $('#transcriptMeta').textContent = s.transcriptMeta || ''; }
  const jobs = sceneJobs(s.id);
  $('#previewState').textContent = jobs.length ? `${jobs.filter(j=>j.status==='done').length}/${jobs.length} ${t().done}` : t().ready;
}
function renderJobs(){
  $('#jobList').innerHTML = state.queue.slice().reverse().map(j=>{
    const f = j.forceId ? state.forces[j.forceId].name : '—';
    const st = j.status==='done'?t().done:j.status==='running'?t().running:j.status==='manual-package'?t().manualPkg:t().waiting;
    const btn = j.status==='manual-package' ? `<button class="mini" data-manual="${j.id}">${t().manualDone}</button>` : '';
    return `<li><strong>${t().jobNames[j.type]}</strong> · ${escapeHtml(j.sceneTitle)}<br><small>${st} · ${f}</small><div class="bar"><i style="width:${j.progress}%"></i></div>${btn}</li>`;
  }).join('') || `<li>${t().ready}</li>`;
  document.querySelectorAll('[data-manual]').forEach(b=>b.onclick=()=>finishJob(state.queue.find(j=>j.id===b.dataset.manual)));
}
function powerPill(f){
  if(REAL_POWERS.includes(f.id)){
    if(vaultKeys[f.id] && f.used < f.capacity) return `<span class="pill real">${t().realConnected}</span>`;
    if(f.used >= f.capacity) return `<span class="pill out">${t().exhausted}</span>`;
    if(connectedKeys.has(f.id)) return `<span class="pill manual">${t().keySaved}</span>`;
    return `<span class="pill off">${t().notConnected}</span>`;
  }
  if(!f.connected) return `<span class="pill off">${t().notConnected}</span>`;
  if((f.exhaustedUntil && Date.now()<f.exhaustedUntil) || f.used>=f.capacity) return `<span class="pill out">${t().exhausted}</span>`;
  if(f.mode==='manual') return `<span class="pill manual">${t().manual}</span>`;
  return `<span class="pill ok">${t().connected}</span>`;
}
function lastCheckedText(f){
  const [year, month, day] = String(f.lastChecked || '').split('-');
  if (!year || !month || !day) return '';
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const date = lang === 'pt' ? `${day}/${month}/${year}` : `${months[Number(month) - 1]} ${Number(day)}, ${year}`;
  return `${t().lastCheckedLabel}: ${date}`;
}
function renderPowers(){
  $('#powerList').innerHTML = Object.values(state.forces).map(f=>{
    const pct = Math.min(100, Math.round(f.used/f.capacity*100));
    return `<div class="power"><div class="power-head"><span>${f.name}</span>${powerPill(f)}</div>
      <small>${f.types.map(x=>t().jobNames[x]).join(' · ')}</small>
      <small><strong>${t().freePowerLabel}</strong> ${escapeHtml(f.freePower[lang])}</small>
      <small class="last-checked">${lastCheckedText(f)}</small>
      <div class="bar"><i style="width:${pct}%"></i></div>
      <small>${REAL_POWERS.includes(f.id)
        ? `~US$ ${f.used.toFixed(2)} ${lang==='pt'?'estimados neste aparelho':'estimated on this device'} / US$ ${f.capacity}`
        : `${f.used}/${f.capacity} ${f.unit} (demo)`}</small></div>`;
  }).join('');
  const row = f => `<div class="connect-row"><div><strong>${f.name}</strong> ${powerPill(f)}<br><small><strong>${t().freePowerLabel}</strong> ${escapeHtml(f.freePower[lang])}</small><small class="last-checked">${lastCheckedText(f)}</small></div>
     <div class="row-btns"><button class="mini" data-connect="${f.id}">${connectedKeys.has(f.id)?t().reconnect:t().connect}</button>
     ${connectedKeys.has(f.id)?`<button class="mini" data-remove="${f.id}">${t().removeKey}</button>`:''}</div></div>`;
  const all = Object.values(state.forces);
  $('#connectList').innerHTML =
    `<div class="connect-group">${t().groupReal}</div>` + all.filter(f=>REAL_POWERS.includes(f.id)).map(row).join('') +
    `<div class="connect-group">${t().groupApi}</div>` + all.filter(f=>!REAL_POWERS.includes(f.id) && f.mode==='api').map(row).join('') +
    `<div class="connect-group">${t().groupManual}</div>` + all.filter(f=>f.mode==='manual' && !f.open).map(row).join('') +
    `<div class="connect-group">${t().groupOpen}</div>` + all.filter(f=>f.open).map(row).join('');
  document.querySelectorAll('[data-connect]').forEach(b=>b.onclick=()=>openWizard(b.dataset.connect));
  document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>removeKey(b.dataset.remove));
}
function renderAll(){ renderScenes(); renderEditor(); renderJobs(); renderPowers(); }
function selectScene(i){ current=i; renderAll(); }

/* ---------- preview canvas (demo cinematic backdrop) ---------- */
let playing=false, playT=0;
function drawPreview(){
  const c=$('#preview'), x=c.getContext('2d'), s=scene();
  const g=x.createLinearGradient(0,0,0,540);
  g.addColorStop(0,'#1d1440'); g.addColorStop(.55,'#3b1d5e'); g.addColorStop(1,'#0b2a4a');
  x.fillStyle=g; x.fillRect(0,0,960,540);
  for(let i=0;i<90;i++){ x.fillStyle=`rgba(255,255,255,${.35+((i*37)%60)/100})`; x.fillRect((i*173)%960,(i*97)%300,2,2); }
  x.fillStyle='#ffd75e'; x.beginPath(); x.arc(480,300,58,0,7); x.fill();
  x.fillStyle='rgba(255,215,94,.25)'; x.beginPath(); x.arc(480,300,95,0,7); x.fill();
  x.fillStyle='#0b0e1a';
  for(let i=0;i<14;i++){ const w=52,h=90+((i*53)%150); x.fillRect(i*70,540-h,w,h);
    x.fillStyle='#ffe9a3'; for(let k=0;k<8;k++) x.fillRect(i*70+8+(k%3)*15,540-h+14+Math.floor(k/3)*26,6,8); x.fillStyle='#0b0e1a'; }
  x.fillStyle='#fff'; x.font='700 30px system-ui'; x.textAlign='center';
  x.fillText(s.title.slice(0,44),480,84);
  x.font='16px system-ui'; x.fillStyle='#c6cdf5';
  x.fillText(lang==='pt'?'prévia de demonstração — suba a primeira imagem da cena':'demo preview — upload the scene first image',480,114);
}
setInterval(()=>{ if(!playing) return; playT=(playT+1)% (scenes.reduce((a,s)=>a+s.dur,0));
  $('#timecode').textContent=fmt(playT);
  $('#scrubFill').style.width=(playT/scenes.reduce((a,s)=>a+s.dur,0)*100)+'%';
  if(!scene().first) drawPreview();
},1000);
$('#playBtn').onclick=()=>{ playing=!playing; $('#playBtn').textContent=playing?'⏸':'▶'; $('#playBtn').style.opacity=playing?.35:1; };

/* ---------- jobs / automatic swap ---------- */
function handleEvents(events, job){
  events.forEach(e=>{
    if(e.type==='swapped') log(t().swapped(state.forces[e.from].name, state.forces[e.to].name));
    if(e.type==='started') log(t().started(t().jobNames[job.type], state.forces[e.forceId].name));
    if(e.type==='manual-package') log(t().pkg(t().jobNames[job.type], state.forces[e.forceId].name));
    if(e.type==='no-force') log(t().noForce(t().jobNames[job.type]));
    if(e.type==='done') log(t().finished(t().jobNames[job.type], state.forces[e.forceId].name));
  });
}
function enqueueJob(type){
  const job = R.enqueue(state, { type, sceneId: scene().id, sceneTitle: scene().title });
  handleEvents(R.dispatch(state, job), job);
  renderAll();
  return job;
}
function finishJob(job){
  if(!job) return;
  // Demo: sometimes the API answers "limit reached" mid-job to show the swap.
  const rateLimited = job.status==='running' && Math.random()<0.35;
  handleEvents(R.complete(state, job, { rateLimited }), job);
  renderAll();
}
setInterval(()=>{
  let changed=false;
  state.queue.forEach(j=>{
    if(j.real) return; // real jobs finish only via the real API answer
    if(j.status==='running'){ j.progress=Math.min(100,j.progress+14+Math.random()*16); changed=true;
      if(j.progress>=100) finishJob(j); }
    if(j.status==='waiting'){ const ev=R.dispatch(state,j); if(j.status!=='waiting'){ handleEvents(ev,j); changed=true; } }
  });
  if(changed){ renderJobs(); renderPowers(); renderScenes(); renderEditor(); }
},700);
async function runRealTranscription(fromAll){
  const s = scene(); const au = sceneAudio[s.id];
  const keys = {}; REAL_POWERS.forEach(id => { if (vaultKeys[id]) keys[id] = vaultKeys[id]; });
  if(!au){ log(t().needAudio); if(!fromAll) $('#audioFile').click(); return; }
  if(!Object.keys(keys).length){
    log(t().needKey);
    if(!fromAll){ document.querySelector('[data-tab="connect"]').click(); openWizard('deepgram'); }
    return;
  }
  const job = R.enqueue(state, { type:'transcription', sceneId:s.id, sceneTitle:s.title,
    real:true, allowedForces: REAL_POWERS.filter(id=>keys[id]) });
  handleEvents(R.dispatch(state, job), job); job.progress = 25; renderAll();
  try{
    const result = await window.FreeReelTranscribe.transcribeWithSwap({
      keys, audio: au.blob, contentType: au.blob.type || 'audio/mpeg',
      language: $('#audioLang').value,
      onStatus: () => { job.progress = Math.min(90, job.progress + 15); renderJobs(); },
      onEvent: e => {
        if(e.type==='exhausted'){ const f = state.forces[e.provider];
          f.used = f.capacity; f.exhaustedUntil = R.renewAt(f, Date.now());
          realUsage[e.provider] = f.used;
          localStorage.setItem('freereel-real-usage', JSON.stringify(realUsage)); }
        if(e.type==='swapped') log(t().swapped(state.forces[e.from].name, state.forces[e.to].name));
        if(e.type==='started'){ job.forceId = e.provider; job.status = 'running'; renderJobs(); renderPowers(); }
      }
    });
    const minutes = (result.duration || 60) / 60;
    const estCost = Math.max(0.01, minutes * 0.01); // conservative local estimate, labeled as such
    job.forceId = result.provider;
    handleEvents(R.complete(state, job, { cost: estCost }), job);
    realUsage[result.provider] = state.forces[result.provider].used;
    localStorage.setItem('freereel-real-usage', JSON.stringify(realUsage));
    s.transcript = result.text;
    s.transcriptMeta = `${state.forces[result.provider].name} · ${result.duration ? Math.round(result.duration)+'s' : ''} · ${new Date().toLocaleString()}`;
    saveScenes(); log(t().transcriptDone(state.forces[result.provider].name));
  }catch(e){
    job.status = 'waiting'; job.forceId = null; job.progress = 0; // scene kept, never lost
    log(t().transcriptFailed(e.message));
    if(e.needsConnection && e.needsConnection.length && !fromAll){
      document.querySelector('[data-tab="connect"]').click(); openWizard(e.needsConnection[0]);
    }
  }
  renderAll();
}
document.querySelectorAll('[data-job]').forEach(b=>b.onclick=()=>
  b.dataset.job==='transcription' ? runRealTranscription(false) : enqueueJob(b.dataset.job));
$('#genAll').onclick=()=>['video','image','voice','music','transcription','text'].forEach((ty,i)=>
  setTimeout(()=> ty==='transcription' ? runRealTranscription(true) : enqueueJob(ty), i*450));

/* ---------- editing / uploads ---------- */
$('#sceneTitle').oninput=e=>{ scene().title=e.target.value; saveScenes(); renderScenes(); $('#previewScene').textContent=`${current+1}. ${scene().title}`; };
$('#scenePrompt').oninput=e=>{ scene().prompt=e.target.value; saveScenes(); };
$('#addScene').onclick=()=>{ scenes.push({id:'s'+Date.now(),title:t().newScene+' '+(scenes.length+1),dur:10,prompt:'',first:null,refs:[]}); current=scenes.length-1; saveScenes(); renderAll(); };
function readFiles(input, cb){ [...input.files].forEach(f=>{ const r=new FileReader(); r.onload=()=>cb(r.result); r.readAsDataURL(f); }); input.value=''; }
$('#firstImage').onchange=e=>readFiles(e.target,url=>{ scene().first=url; saveScenes(); renderEditor(); });
$('#refImages').onchange=e=>readFiles(e.target,url=>{ scene().refs.push(url); saveScenes(); renderEditor(); });
$('#audioFile').onchange=e=>{ const f=e.target.files[0]; e.target.value='';
  if(f){ sceneAudio[scene().id] = { blob:f, name:f.name }; log(t().audioReady(f.name)); renderEditor(); } };

/* ---------- tabs / flags ---------- */
document.querySelectorAll('.tab').forEach(tab=>tab.onclick=()=>{
  document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x===tab));
  ['prompt','powers','connect'].forEach(k=>$('#tab-'+k).hidden = k!==tab.dataset.tab);
});
$('#flagEn').onclick=()=>{ lang='en'; localStorage.setItem('freereel-lang','en'); applyLang(); };
$('#flagPt').onclick=()=>{ lang='pt'; localStorage.setItem('freereel-lang','pt'); applyLang(); };

/* ---------- sign-in (demo) ---------- */
const user = JSON.parse(localStorage.getItem('freereel-user')||'null');
function renderUser(){ $('#userBtn').innerHTML = user ? `👤 ${escapeHtml(user.name)}` : `👤 ${t().signIn}`; }
$('#userBtn').onclick=()=>$('#loginModal').hidden=false;
$('#loginClose').onclick=()=>$('#loginModal').hidden=true;
function doLogin(name,email){ localStorage.setItem('freereel-user',JSON.stringify({name,email})); location.reload(); }
$('#loginBtn').onclick=()=>doLogin($('#loginName').value||'Creator', $('#loginEmail').value||'');
$('#googleBtn').onclick=()=>doLogin('Wilson (Google demo)','wilsondsgn@gmail.com');

/* ---------- encrypted key vault (AES-GCM + PBKDF2) ---------- */
let vaultKey=null;
async function deriveKey(pass, salt){
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:120000,hash:'SHA-256'}, base, {name:'AES-GCM',length:256}, false, ['encrypt','decrypt']);
}
const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = s => Uint8Array.from(atob(s), c=>c.charCodeAt(0));
async function vaultSave(obj){
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt({name:'AES-GCM',iv}, vaultKey, new TextEncoder().encode(JSON.stringify(obj)));
  const prev = JSON.parse(localStorage.getItem('freereel-vault')||'{}');
  localStorage.setItem('freereel-vault', JSON.stringify({salt:prev.salt, iv:b64(iv), data:b64(data)}));
}
async function vaultLoad(){
  const v = JSON.parse(localStorage.getItem('freereel-vault'));
  const plain = await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(v.iv)}, vaultKey, unb64(v.data));
  return JSON.parse(new TextDecoder().decode(plain));
}
$('#vaultBtn').onclick=async()=>{
  const pass = $('#vaultPass').value;
  if(!pass){ $('#vaultState').textContent=t().setPass; return; }
  try{
    let v = JSON.parse(localStorage.getItem('freereel-vault')||'null');
    if(!v){ const salt=crypto.getRandomValues(new Uint8Array(16));
      localStorage.setItem('freereel-vault', JSON.stringify({salt:b64(salt)}));
      vaultKey = await deriveKey(pass, salt); await vaultSave({});
    } else { vaultKey = await deriveKey(pass, unb64(v.salt)); vaultKeys = await vaultLoad(); }
    REAL_POWERS.forEach(id => { state.forces[id].connected = !!vaultKeys[id]; });
    $('#vaultState').textContent = t().vaultOpen;
    REAL_POWERS.filter(id=>vaultKeys[id]).forEach(id=>log(`🔌 ${state.forces[id].name}: ${t().realConnected}`));
    renderPowers();
  }catch(e){ vaultKey=null; $('#vaultState').textContent='✖'; }
};

/* ---------- connect wizard ---------- */
let wizardForce=null;
function openWizard(id){
  wizardForce = state.forces[id];
  $('#wizardTitle').textContent = `${t().connect}: ${wizardForce.name}`;
  const steps = REAL_POWERS.includes(wizardForce.id) ? t().wizardReal(wizardForce.name)
    : wizardForce.open ? t().wizardOpen(wizardForce.name)
    : wizardForce.mode==='api' ? t().wizardApi(wizardForce.name) : t().wizardManual(wizardForce.name);
  $('#wizardSteps').innerHTML = steps.map(s=>`<li>${escapeHtml(s)}</li>`).join('');
  $('#wizardSite').href = wizardForce.site;
  $('#wizardKeyBox').style.display = wizardForce.mode==='api' ? '' : 'none';
  $('#wizardKey').value='';
  $('#wizardModal').hidden=false;
}
$('#wizardClose').onclick=()=>$('#wizardModal').hidden=true;
$('#wizardSave').onclick=async()=>{
  const key = $('#wizardKey').value.trim();
  if(wizardForce.mode==='api' && key){
    if(!vaultKey){ $('#vaultState').textContent=t().setPass; document.querySelector('[data-tab="connect"]').click(); $('#wizardModal').hidden=true; return; }
    const obj = await vaultLoad(); obj[wizardForce.id]=key; await vaultSave(obj);
    vaultKeys[wizardForce.id]=key;
  }
  connectedKeys.add(wizardForce.id);
  localStorage.setItem('freereel-connected', JSON.stringify([...connectedKeys]));
  wizardForce.connected = REAL_POWERS.includes(wizardForce.id) ? !!vaultKeys[wizardForce.id] : true;
  $('#wizardModal').hidden=true; renderPowers();
  log(`🔌 ${wizardForce.name}: ${REAL_POWERS.includes(wizardForce.id) && vaultKeys[wizardForce.id] ? t().realConnected : t().connected}`);
};
async function removeKey(id){
  if(vaultKey){ const obj = await vaultLoad(); delete obj[id]; await vaultSave(obj); }
  delete vaultKeys[id]; connectedKeys.delete(id);
  localStorage.setItem('freereel-connected', JSON.stringify([...connectedKeys]));
  if(REAL_POWERS.includes(id)) state.forces[id].connected = false;
  renderPowers(); log(`🔌 ${state.forces[id].name}: ${t().notConnected}`);
}

applyLang(); renderUser();
if(new URLSearchParams(location.search).has('demo')) setTimeout(()=>$('#genAll').click(), 300);
log(lang==='pt'?'🎬 Estúdio pronto. Aperte “Rodar cena inteira” e veja a troca de força.':'🎬 Studio ready. Press “Run whole scene” and watch the power swap.');
