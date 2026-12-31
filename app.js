'use strict';
const R = window.FreeReelRouter;
const $ = s => document.querySelector(s);

const I18N = {
  en: { tagline:'Free anime cinema, powered by free compute', demoBadge:'PROTOTYPE · demo powers', support:'💚 Support the creator', signIn:'Sign in',
    episode:'Episode', scene:'Scene', queue:'Job queue', activity:'Power activity',
    demoNote:'Demo mode: powers are simulated with the real researched free limits (scaled) so you can watch the automatic swap. No real video is generated yet — real APIs plug in one by one.',
    tabPrompt:'Prompt', tabPowers:'Powers', tabConnect:'Connect', sceneTitle:'Scene title',
    story:'Story / prompt (write as much as you want)', firstImage:'First image (starting frame)', uploadFirst:'⬆ Upload first image',
    refImages:'Reference images (characters, places, style)', uploadRefs:'⬆ Upload references',
    genVideo:'Generate video', genImage:'Generate image', genVoice:'Voice', genTranscription:'Transcribe', genText:'Script help', genAll:'Run whole scene',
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
    manualDone:'I ran it — attach result (demo)', jobNames:{video:'Video',image:'Image',voice:'Voice',transcription:'Transcription',text:'Script',code:'Assembly'},
    wizardApi:f=>[`Open the official ${f} site and sign in with your own Google/e-mail (free).`,`Create an API key in the official panel.`,`Copy the key and paste it below — it goes only into your encrypted vault.`,`Done: FreeReel can now call this power and swap automatically when its free limit ends.`],
    wizardManual:f=>[`Open the official ${f} site and sign in with your own Google/e-mail (free).`,`This power has no free API, so FreeReel prepares the package (prompt, references, notebook).`,`You press run/generate there and the result returns to the scene here.`,`No password is ever asked or stored.`],
    newScene:'New scene', scenePromptPh:'Describe the scene, camera, dialogue, mood… as long as you want.' },
  pt: { tagline:'Cinema de anime grátis, movido a forças gratuitas', demoBadge:'PROTÓTIPO · forças de demonstração', support:'💚 Apoie o criador', signIn:'Entrar',
    episode:'Episódio', scene:'Cena', queue:'Fila de trabalhos', activity:'Atividade das forças',
    demoNote:'Modo demonstração: as forças são simuladas com os limites gratuitos reais pesquisados (em escala) para você ver a troca automática. Nenhum vídeo de verdade é gerado ainda — as APIs reais entram uma de cada vez.',
    tabPrompt:'Prompt', tabPowers:'Forças', tabConnect:'Conectar', sceneTitle:'Título da cena',
    story:'História / prompt (escreva o quanto quiser)', firstImage:'Primeira imagem (quadro inicial)', uploadFirst:'⬆ Subir primeira imagem',
    refImages:'Imagens de referência (personagens, lugares, estilo)', uploadRefs:'⬆ Subir referências',
    genVideo:'Gerar vídeo', genImage:'Gerar imagem', genVoice:'Voz', genTranscription:'Transcrever', genText:'Ajuda no roteiro', genAll:'Rodar cena inteira',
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
    manualDone:'Rodei lá — anexar resultado (demonstração)', jobNames:{video:'Vídeo',image:'Imagem',voice:'Voz',transcription:'Transcrição',text:'Roteiro',code:'Montagem'},
    wizardApi:f=>[`Abra o site oficial do ${f} e entre com seu próprio Google/e-mail (grátis).`,`Crie uma chave de API no painel oficial.`,`Copie a chave e cole abaixo — ela vai só para o seu cofre cifrado.`,`Pronto: o FreeReel já pode chamar essa força e trocar automaticamente quando o limite gratuito acabar.`],
    wizardManual:f=>[`Abra o site oficial do ${f} e entre com seu próprio Google/e-mail (grátis).`,`Essa força não tem API gratuita, então o FreeReel prepara o pacote (prompt, referências, notebook).`,`Você aperta rodar/gerar lá e o resultado volta para a cena aqui.`,`Nenhuma senha é pedida ou guardada, nunca.`],
    newScene:'Nova cena', scenePromptPh:'Descreva a cena, câmera, falas, clima… o quanto quiser.' }
};
let lang = localStorage.getItem('freereel-lang') || 'en';
const t = () => I18N[lang];

const COLORS = ['#ffd75e','#5eead4','#f9a8d4','#a5b4fc','#86efac','#fca5a5','#93c5fd'];
let scenes = JSON.parse(localStorage.getItem('freereel-scenes') || 'null') || [
  { id:'s1', title:'Opening — the golden angel returns', dur:10, prompt:'Krasgnaél, the angel in golden technological armor, descends over a cyberpunk city at dusk. Rain of neon light, camera slowly pushes in on his face. He whispers: "I came back for her." Anime cinematic style, dramatic rim light, 16:9.', first:null, refs:[] },
  { id:'s2', title:'The cocoon laboratory', dur:10, prompt:'Inside a cold laboratory, soulless cyborg villains guard a scientific cocoon where an unborn girl sleeps, her infinite soul energy glowing. Slow dolly shot, blue and gold contrast.', first:null, refs:[] },
  { id:'s3', title:'Rescue and escape', dur:10, prompt:'Krasgnaél breaks the cocoon, cradles the light of the little soul and flies through the neon city toward the dawn. Epic orchestral mood, speed lines, hopeful ending.', first:null, refs:[] },
  { id:'s4', title:'Title card', dur:10, prompt:'Golden title appears over the sunrise city: RAGNAROK CYBERPUNK. Particles of light, choir swell, fade to white.', first:null, refs:[] }
];
let current = 0;
const state = R.createState(Date.now());
const connectedKeys = new Set(JSON.parse(localStorage.getItem('freereel-connected') || '[]'));
Object.values(state.forces).forEach(f => { f.connected = true; }); // demo: all powers demo-connected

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
  if(!f.connected) return `<span class="pill off">${t().notConnected}</span>`;
  if(f.exhaustedUntil && Date.now()<f.exhaustedUntil) return `<span class="pill out">${t().exhausted}</span>`;
  if(f.mode==='manual') return `<span class="pill manual">${t().manual}</span>`;
  return `<span class="pill ok">${t().connected}</span>`;
}
function renderPowers(){
  $('#powerList').innerHTML = Object.values(state.forces).map(f=>{
    const pct = Math.min(100, Math.round(f.used/f.capacity*100));
    return `<div class="power"><div class="power-head"><span>${f.name}</span>${powerPill(f)}</div>
      <small>${f.types.map(x=>t().jobNames[x]).join(' · ')} — ${f.realLimit}</small>
      <div class="bar"><i style="width:${pct}%"></i></div>
      <small>${f.used}/${f.capacity} ${f.unit} (demo scale)</small></div>`;
  }).join('');
  $('#connectList').innerHTML = Object.values(state.forces).map(f=>
    `<div class="connect-row"><div><strong>${f.name}</strong><br><small>${f.realLimit}</small></div>
     <button class="mini" data-connect="${f.id}">${connectedKeys.has(f.id)?t().reconnect:t().connect}</button></div>`).join('');
  document.querySelectorAll('[data-connect]').forEach(b=>b.onclick=()=>openWizard(b.dataset.connect));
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
    if(j.status==='running'){ j.progress=Math.min(100,j.progress+14+Math.random()*16); changed=true;
      if(j.progress>=100) finishJob(j); }
    if(j.status==='waiting'){ const ev=R.dispatch(state,j); if(j.status!=='waiting'){ handleEvents(ev,j); changed=true; } }
  });
  if(changed){ renderJobs(); renderPowers(); renderScenes(); renderEditor(); }
},700);
document.querySelectorAll('[data-job]').forEach(b=>b.onclick=()=>enqueueJob(b.dataset.job));
$('#genAll').onclick=()=>['video','image','voice','transcription','text'].forEach((ty,i)=>setTimeout(()=>enqueueJob(ty), i*450));

/* ---------- editing / uploads ---------- */
$('#sceneTitle').oninput=e=>{ scene().title=e.target.value; saveScenes(); renderScenes(); $('#previewScene').textContent=`${current+1}. ${scene().title}`; };
$('#scenePrompt').oninput=e=>{ scene().prompt=e.target.value; saveScenes(); };
$('#addScene').onclick=()=>{ scenes.push({id:'s'+Date.now(),title:t().newScene+' '+(scenes.length+1),dur:10,prompt:'',first:null,refs:[]}); current=scenes.length-1; saveScenes(); renderAll(); };
function readFiles(input, cb){ [...input.files].forEach(f=>{ const r=new FileReader(); r.onload=()=>cb(r.result); r.readAsDataURL(f); }); input.value=''; }
$('#firstImage').onchange=e=>readFiles(e.target,url=>{ scene().first=url; saveScenes(); renderEditor(); });
$('#refImages').onchange=e=>readFiles(e.target,url=>{ scene().refs.push(url); saveScenes(); renderEditor(); });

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
    } else { vaultKey = await deriveKey(pass, unb64(v.salt)); await vaultLoad(); }
    $('#vaultState').textContent = t().vaultOpen;
  }catch(e){ vaultKey=null; $('#vaultState').textContent='✖'; }
};

/* ---------- connect wizard ---------- */
let wizardForce=null;
function openWizard(id){
  wizardForce = state.forces[id];
  $('#wizardTitle').textContent = `${t().connect}: ${wizardForce.name}`;
  const steps = wizardForce.mode==='api' ? t().wizardApi(wizardForce.name) : t().wizardManual(wizardForce.name);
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
  }
  connectedKeys.add(wizardForce.id);
  localStorage.setItem('freereel-connected', JSON.stringify([...connectedKeys]));
  wizardForce.connected = true;
  $('#wizardModal').hidden=true; renderPowers();
  log(`🔌 ${wizardForce.name}: ${t().connected}`);
};

applyLang(); renderUser();
if(new URLSearchParams(location.search).has('demo')) setTimeout(()=>$('#genAll').click(), 300);
log(lang==='pt'?'🎬 Estúdio pronto. Aperte “Rodar cena inteira” e veja a troca de força.':'🎬 Studio ready. Press “Run whole scene” and watch the power swap.');
