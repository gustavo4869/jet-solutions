# JetSolutions — site de portfólio da empresa

Site single page estático (HTML + CSS + JS puro, sem build) da **Jet Solutions**, para captar clientes de sistemas e soluções sob medida. Conteúdo em PT-BR. Não confundir com `..\Portfolio` (currículo pessoal do Gustavo).

## Rodar / conferir
- Abrir `index.html` no navegador (não precisa de servidor).
- `node --check js/main.js` para checar sintaxe.

## Mapa
| Arquivo | O que tem |
|---|---|
| `index.html` | Seções: hero, serviços, portfólio (filtros), processo, diferenciais, tecnologias, contato |
| `css/style.css` | Tema escuro; cores em `:root` (`--accent` laranja é a marca provisória) |
| `js/main.js` | Configuração de contato (`MAIL`, `WHATSAPP`), filtros, formulário → `mailto`, contagem de projetos |
| `assets/projects/` | Prints (públicos, mascarados). Originais sem máscara ficam em `assets/_originais/` (fora do git) |

## Regras
- Cada projeto é um `<article class="card" data-cat="...">`; categorias: `sistema`, `site`, `loja`, `iot`, `ferramenta` (pode ter mais de uma, separadas por espaço).
- Selos de status verdadeiros: `Em produção`/`No ar` (verde), `Em implantação`/`Em desenvolvimento`/`Piloto` (`badge--wip`), `Uso próprio`/`Ferramenta` (`badge--off`).
- Não inventar números, depoimentos, prazos ou garantias. Não expor clientes além dos já públicos, URLs/IDs de ambientes, tokens ou dados reais nos prints.
- Python só aparece em ferramentas internas, nunca como experiência profissional (ver `projects/portfolio/contexto.md` no workspace).
- Contato: e-mail é montado por JS (`MAIL`); WhatsApp só aparece se `WHATSAPP` tiver número.
