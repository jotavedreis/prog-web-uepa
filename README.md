# prog-web-uepa

Este repositório acomoda as páginas desenvolvidas durante as disciplinas de **Programação Web I** e **II** na UEPA.

## Estrutura

```
prog-web-uepa/
├── index.html                    # Hub principal (disciplinas)
├── style/
│   ├── tokens.css               # Design tokens globais (cores, tipografia, espaçamento)
│   ├── nav.css                  # Navegação compartilhada (sticky nav + breadcrumb)
│   ├── components.css           # Componentes compartilhados (cards, botões, hero, etc.)
│   ├── hub.css                  # Estilos específicos do Hub
│   └── components.css           # Componentes UI reutilizáveis
├── prog-web-1/
│   ├── index.html               # Página principal Prog. Web I
│   ├── style/
│   │   ├── main.css             # Estilos base da página
│   │   ├── home.css             # Estilos específicos do index
│   │   └── paginas.css          # Estilos das páginas internas
│   ├── pages/
│   │   ├── portifolio.html
│   │   ├── experiencia.html
│   │   └── contato.html
│   └── Segunda-Parte/
│       ├── index.html           # Exercícios (landing)
│       ├── css/
│       │   ├── base.css         # Wrapper fino (importa tokens globais)
│       │   └── style.css        # Estilos específicos
│       └── pages/
│           ├── questao-02/
│           │   ├── pg2.html
│           │   └── css/pg2.css
│           ├── questao-03/
│           │   ├── pg3.html
│           │   ├── css/pg3.css
│           │   └── js/pg3.js
│           ├── questao-04/
│           │   ├── pg4.html
│           │   ├── css/pg4.css
│           │   └── js/pg4.js
│           └── questao-05/
│               ├── pg5.html
│               ├── css/pg5.css
│               └── js/pg5.js
│
└── public/                      # Assets estáticos (favicons, imagens, JS)
```

## Design System (ASCII Theme)

- **Cores**: Deep Black (`#050508`), Base Dark (`#0A0A12`), Elevated (`#11111A`), Purple Accent (`#7B3FE4` / `#9B6BFF` / `#C4A3FF`)
- **Tipografia**: IBM Plex Sans / Mono, VT323 (display), JetBrains Mono (code)
- **Espaçamento**: Escala 4px (--space-1 a --space-16)
- **Efeitos ASCII**: Scanlines, cantos decorativos, glitch text, glow roxo
- **Componentes**: Botões, cards, navegação, hero, breadcrumb, formulários, tabelas

## Navegação Compartilhada

Todas as páginas usam a mesma sticky nav (`.nav`) com:
- Link "Hub" para voltar ao índice principal
- Links para Perfil, Portfólio, Experiência, Contato
- Destaque "Exercícios JS" para a Segunda-Parte
- Menu hambúrguer responsivo (< 768px)
- Breadcrumb nas páginas da Segunda-Parte

## Acesso

- **Hub**: https://jotavedreis.github.io/prog-web-uepa/
- **Prog. Web I**: https://jotavedreis.github.io/prog-web-uepa/prog-web-1/
- **Exercícios JS**: https://jotavedreis.github.io/prog-web-uepa/prog-web-1/Segunda-Parte/

## Desenvolvimento

```bash
# Servir localmente (ex: com Python)
python -m http.server 8000

# Ou com Node
npx serve .
```
