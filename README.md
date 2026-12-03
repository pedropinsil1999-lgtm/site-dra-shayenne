# Prévia do site: Dra. Shayenne Frulani

Site estático de uma página, sem build. Abre direto no navegador (`index.html`) e publica no Netlify arrastando esta pasta (`site/`).

## O que trocar, e onde

| O que | Onde | Como |
| --- | --- | --- |
| WhatsApp (todos os botões) | `config.js`, linha `WHATSAPP` | Só números, formato `55DDDNUMERO`. Ex.: `5524999999999` |
| Mensagem do WhatsApp | `config.js`, `WHATSAPP_MENSAGEM` | Texto que chega pré-preenchido |
| Nome do consultório/marca | `config.js`, `CLINIC_NAME` | Vazio usa "Dra. Shayenne Frulani". Preenchido, troca o nome do menu, do rodapé e do título |
| Instagram | `config.js`, `INSTAGRAM` | Só o usuário, sem `@`. Enquanto estiver `PREENCHER`, o link do rodapé abre o Instagram genérico |
| Horários | `config.js`, `HORARIOS` | Uma linha por faixa: `["Segunda a sexta", "8h às 18h"]` |
| Textos | `index.html` | Procure a frase e troque. Cada seção tem um comentário com o número e o nome |
| Fotos | pasta `img/` | Troque o arquivo mantendo o nome, ou ajuste o `src` no `index.html`. Use WebP, mínimo 1000 px de largura para fotos grandes |
| Foto do consultório | `index.html`, seção `#consulta` | Procure o comentário `PLACEHOLDER: trocar por foto real do consultório` e troque o bloco `<div class="slot ...">` logo abaixo por `<figure class="pic span-6 start-7"><img src="img/consultorio.webp" alt="..."></figure>` |
| Mapa | `index.html`, seção `#visita` | Procure o comentário `PLACEHOLDER: bloco do mapa` (mesmo formato do bloco acima) |
| Cores | `index.html`, bloco `:root` no `<head>` | `--p-accent` é a cor dos botões. `--p-bg` é o fundo |
| Botões | `index.html`, `<html data-buttons="pill">` | `pill` (arredondado), `block` (quadrado) ou `solid`. O contorno do botão secundário está no CSS da página, procure `.btn--secondary` |
| Animações | `motion.js` | GSAP 3 + ScrollTrigger. Duração (`duration`), distância (`y`), atraso entre itens (`stagger`) e o ponto da tela em que cada bloco entra (`start`) estão comentados em cada trecho |
| Endereço | `index.html` (kicker do herói, seção Visita, dados estruturados no `<head>`) | Procure `Rua Sete de Setembro` |

## Antes de publicar de verdade

1. Preencher `config.js` (WhatsApp, Instagram, horários, nome do consultório).
2. Trocar o placeholder de foto do consultório e o do mapa.
3. Remover `<meta name="robots" content="noindex, nofollow">` do `<head>` (a prévia não deve ser indexada, o site final deve).
4. Descomentar e preencher `<link rel="canonical">` com o domínio.
5. Conferir tudo com o CRO/CFO, em especial o texto das perguntas frequentes e a foto da seção Face (veja o aviso abaixo).

## Como publicar (Netlify)

**Pelo painel:** entre em app.netlify.com, vá em *Sites*, arraste a pasta inteira do projeto (a que contém `index.html`) para a área de upload. Pronto, o Netlify gera um link.

**Pela linha de comando:**

```bash
npm install -g netlify-cli
netlify deploy --dir=. --prod
```

Não há build: o diretório de publicação é a própria pasta.

## Animações (GSAP)

Tudo está em `motion.js`; as bibliotecas ficam em `assets/vendor/` (sem CDN).

1. Entrada do herói: título palavra a palavra, texto, botões, foto abrindo em máscara e cartão com o CRO.
2. Cada seção: títulos, listas, perguntas e textos entram escalonados ao rolar.
3. Fotos: abrem em máscara ao entrar e têm parallax leve.
4. Frase de integração: as palavras acendem conforme o scroll.
5. Método: os 4 passos acendem um a um conforme a seção atravessa a tela.

Se o visitante pediu "reduzir movimento" no sistema, nada anima e tudo aparece de uma vez. Se o GSAP não carregar em 4 segundos, a página também aparece normalmente.

## Estrutura

```
index.html      a página inteira
config.js       dados da cliente (WhatsApp, Instagram, horários, nome)
motion.js       animações em GSAP
img/            fotos otimizadas (WebP, tamanhos responsivos)
assets/         estilos e scripts do sistema de design e o GSAP (não editar)
favicon.svg     ícone da aba
share.jpg       imagem de pré-visualização ao compartilhar o link
```

## Aviso sobre publicidade odontológica

A foto em que a Dra. mostra um frasco com a marca visível de um medicamento não foi usada inteira: só o recorte do rosto, sem o frasco. Publicidade de medicamento de venda controlada ao público costuma ser vetada (ANVISA e CRO/CFO). O site não traz preço, promoção, promessa de resultado nem "antes e depois". Se um dia houver "antes e depois", siga a resolução vigente do CFO.
