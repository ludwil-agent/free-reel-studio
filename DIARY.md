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
