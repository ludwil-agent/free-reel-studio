# Diário — FreeReel Studio

## 31/12/2026 — nascimento (ideia nº 2 do Diário de Ideias Malucas)

Wilson aprovou construir o protótipo da plataforma-estúdio de anime
conectando forças gratuitas, com troca automática (acabou uma, entra outra),
tela bonita parecendo editor de vídeo, prompt com descrição bem grande,
primeira imagem + várias referências, público/parceiros usando, e nome em
inglês com anime/cinema/free ("anime studio" já existe).

**Nome escolhido: FreeReel Studio** — "free" (grátis, como ele pediu) +
"reel" (rolo de filme, cinema). Tagline: "Free anime cinema, powered by
free compute". Alternativas consideradas: CineFree, FrameForge Free,
AniFree Studio, FreeToon Cinema.

**Veredito honesto aplicado:** cadastro automático nas plataformas de
terceiros não dá (termos proíbem cadastro por robô, exige verificação
humana/celular/captcha, guardar senha alheia é risco). Caminho certo:
login no nosso app com Google/e-mail; assistente guiado por força ("conecte
em 1 minuto, guiado"), pessoa entra no site oficial e cola só a própria
chave de API no cofre cifrado dela. Senha nunca pedida nem guardada.
Forças manuais (Kaggle/Colab/Flow) sem API: plataforma prepara o pacote,
pessoa aperta rodar, resultado volta. Forças API trocam sozinhas no limite.

**Protótipo construído:** editor com linha do tempo de cenas, prévia grande,
prompt grande por cena, upload de primeira imagem + referências, fila de
trabalhos, medidor de forças com limites reais pesquisados, painel de
conexões com assistente guiado, cofre de chaves cifrado AES-GCM, entrada
demo local rotulada, inglês primeiro com bandeiras 🇺🇸/🇧🇷, botão de apoio
Ko-fi, PolyForm + NOTICE. Forças em modo demonstração rotulado (simulação
do roteamento/troca em escala, sem fingir vídeo real); arquitetura pronta
para plugar APIs reais uma de cada vez. Testes do roteador em
tests/router.test.cjs. Sem publicação em vitrine: Wilson testa primeiro.

**Publicado no GitHub para teste (31/12/2026 19:31):** Wilson aprovou
("Pode publicar no GitHub e mandar aqui"). Repositório público
https://github.com/ludwil-agent/free-reel-studio e GitHub Pages no ar em
https://ludwil-agent.github.io/free-reel-studio/ — conferido HTTP 200,
título "FreeReel Studio — Free anime cinema", botão "Run whole scene",
bandeiras 🇺🇸/🇧🇷, selo "PROTOTYPE · demo powers" e arquivos servidos
(app.js, router.js, styles.css, icon.svg). Só para Wilson testar no
celular; nenhuma vitrine anunciada, nenhum cadastro, nenhum gasto.
Anunciar só quando ele aprovar depois do teste.

**Transcrição real plugada (Wilson aprovou em 31/12/2026 19:38):** Deepgram
(US$ 200) e AssemblyAI (US$ 50), as duas forças que Wilson já tem do
FreeStack, agora funcionam de verdade no app — para ele mostrar funcionando.
Desenho seguro: nenhuma chave no código/GitHub; a pessoa cola a própria
chave no cofre cifrado (AES-GCM) e o navegador chama a API oficial direto
com a chave dela (CORS das duas APIs conferido em 31/12/2026 com a origem
do GitHub Pages: Deepgram ecoa a origem e permite authorization; AssemblyAI
allow-origin *). Cliente novo `transcription.js`: ordem Deepgram →
AssemblyAI, erro de limite/cota (429/402/insufficient) marca a força
esgotada e pula para a outra, cena que falha fica guardada na fila, sem
chave o app abre o assistente guiado de conexão (1 minuto, site oficial,
colar a chave no cofre). Upload de áudio por cena + idioma Auto/PT/EN +
transcrição real salva na cena. Aba Conectar virou a filinha pedida pelo
Wilson: ✅ real agora (Deepgram/AssemblyAI), 🔌 pronta para conectar
(guiado), 📦 pacote manual (Kaggle/Colab/Flow), com nota de que mais
forças entram pesquisando e conectando aos poucos. Selo honesto novo:
"PROTOTYPE · real transcription, demo powers" — vídeo/imagem/voz/roteiro
continuam demonstração rotulada. Testes: roteador 13/13 +
transcription.test.cjs 18/18 (respostas simuladas; nenhum crédito do Wilson
gasto — teste com crédito real só ele faz, colando a chave dele).
**Como Wilson testa:** abrir o site, aba Conectar, criar/abrir o cofre com
uma senha dele, conectar Deepgram (site oficial → API Keys → criar chave →
colar no cofre) e/ou AssemblyAI, subir um áudio curto na cena e apertar
Transcrever. Publicado no GitHub/Pages para ele mostrar; vitrine só depois
que ele aprovar testando.
