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

**Kling AI como força de vídeo candidata (pergunta do Wilson, 31/12/2026
20:09; pesquisa registrada na ideia nº 2 do Diário de Ideias Malucas):**
Wilson perguntou do "cling quatro ponto cinco" gratuito com créditos.
Veredito honesto conferido em 31/12/2026: o Kling 4.5 Preview existe
(14/12/2026, clipes 3–45s com som), mas é **só para assinante pago** —
não está no gratuito. O plano Basic gratuito do Kling não tem crédito
diário/mensal publicado (só cadastro/login mensal em quantidade não
publicada; "66/dia" é mito, 66 é a taxa de compra), sai com marca d'água,
sem uso comercial, teto 720p. A API oficial do Kling é paga (pacotes
pré-pagos, trial ~US$ 9–9,80/30 dias, pacotes cheios a partir de
US$ 500–700/180 dias), sem cota gratuita. **Como conectaria no FreeReel:**
força manual com pacote, igual Flow — o app prepara prompt + referência,
a pessoa gera no site do Kling, baixa e anexa na cena; por chave no cofre
só se um dia houver assinatura/pacote de API aprovado pelo Wilson com
teto. Novas forças manuais de vídeo pesquisadas junto: **Dreamina
(Seedance) 120 créditos/dia** no gratuito (marca d'água, sem comercial) e
**PixVerse 60 + 30 créditos/dia** até 540p com marca d'água; Hailuo é só
boas-vindas de 3 dias, Pika/Luma sem gratuito útil. Nada cadastrado nem
gasto; entram na filinha quando Wilson mandar construir.

**Forças chinesas + filinha completa com a força gratuita de cada uma
(Wilson aprovou em 31/12/2026 20:10–20:12):** Wilson mandou pesquisar as
IAs chinesas ("queen" = Qwen, da Alibaba) e, respondendo ao pedido de
autorização expressa por causa da checagem de segurança na pasta, disse
"sim ok você pode colocar lá mas você vê quanto de força eles tem gratuito
pra gente também" — autorizado mexer na pasta e mostrar quanto de força
gratuita cada força tem. Pesquisa completa registrada na ideia nº 2 do
Diário de Ideias Malucas (conferida em 31/12/2026, sem cadastro nem
gasto). **Entraram na filinha do app** (aba Conectar + medidor de forças,
32 forças no total, cada uma mostrando em EN/PT quanto de força gratuita
tem — cota/créditos, renovação, marca d'água/uso comercial e como
conecta; quantidade não divulgada escrita como não divulgada, sem
inventar):
- **Manual com pacote (vídeo):** Kling (sem crédito diário/mensal
  publicado, só cadastro/login mensal em quantidade não divulgada;
  4.5 Preview só pago; marca d'água, 720p), Dreamina 120 créditos/dia,
  PixVerse 60 + 30/dia até 540p, Vidu créditos de login em quantidade
  não divulgada (~20s/mês a 540p) — todos com marca d'água/sem comercial
  no gratuito.
- **Chave no cofre (automático):** Zhipu GLM Flash (gratuito permanente
  na API, sem cartão, limite exato não divulgado), SiliconFlow (US$ 1
  inicial, 200+ modelos numa chave), Qwen API (~1M tokens/modelo por 90
  dias; cadastro pede método de pagamento — só com ok do Wilson), Fish
  Audio (8.000 créditos/mês ~7 min de voz + modelo free de teste na API).
- **Modelo aberto no Kaggle (sem cota, sem marca d'água, grupo novo na
  aba Conectar):** Wan 2.2 e HunyuanVideo 1.5 e CogVideoX-2B (vídeo),
  Qwen-Image e Kolors (imagem; Kolors comercial pede registro),
  CosyVoice (voz), ACE-Step (música com vocal 50+ línguas, MIT, saída
  comercial) e SenseVoice (transcrição; PT não é o forte). Limite é a
  GPU gratuita do Kaggle (~30h/semana).
- **Manual (voz/música):** MiniMax Audio 10.000 créditos/mês no site
  (~12 min de voz ou ~33 músicas); API sem cota gratuita.
- Botão novo **Música** na cena (ACE-Step → MiniMax → SiliconFlow) e
  "Rodar cena inteira" inclui música. Ordem de troca atualizada por tipo
  (API automática primeiro, manual/aberto depois). Transcrição real
  Deepgram → AssemblyAI intacta; nenhuma chave no código; vídeo/imagem/
  voz/música/roteiro seguem demonstração rotulada até plugar API real uma
  de cada vez. Testes: roteador 32/32 (inclui toda força com força
  gratuita EN/PT, sem duplicidade, música no ACE-Step) + transcrição
  18/18. Publicado no GitHub/Pages; nenhuma vitrine anunciada.

**Lançamento nas vitrines autorizado (01/01/2027 14:53–14:54):** Wilson
disse "o nosso aplicativo de anime também você pode publicar também...
avisa pra todo mundo, põe nas plataformas" e acrescentou: "O aplicativo
mesmo eu vou estar testando, mas mesmo assim você publica lá se alguém ver
alguma coisa diferente já vai ajudando pra gente estar melhorando". Ou
seja: ele segue testando em paralelo (ainda não conectou as chaves dele,
sem pressa) e quer publicado mesmo assim, convidando feedback específico
(conectar uma força, transcrever um áudio, fila de cotas), com sugestões
aplicadas e reteste pedido. Preparação local feita em 01/01/2027: prints
reais em `lancamento/` (editor, fila de forças, aba Connect com cotas,
fila rodando), vídeo demo de 13s do editor/fila, logo/galeria Product
Hunt e textos honestos em `SHOWCASE.md` (protótipo em evolução, transcrição
real, resto demonstração rotulada, sem promessa de força infinita).
Publicação nas vitrines (AI Lounge avisando o pessoal, Product Hunt,
Indie Hackers, Peerlist, LinkedIn, Reddit, X; itch.io/Dev.to só se
honesto/sem pausa) fica com o agente de navegador — registrar links aqui
quando voltarem. Coordenado com o lançamento do SNITCH DOMINO 3D no mesmo
dia: posts separados, aviso ao pessoal pode citar os dois.
