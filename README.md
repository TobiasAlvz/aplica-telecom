# APLiCA Telecom — V0.1 | demonstração comercial

**Status: protótipo privado, não aprovado para produção.**

Objetivo: apresentar a estrutura, a experiência visual e as funcionalidades propostas, com conteúdo genérico claramente identificado. Não é um site de contratação, não contém credenciais, não coleta dados e não modifica o domínio aplica.net.br.

## Abrir a demonstração agora

Abra `demo/index.html` no Chrome ou Edge. É uma cópia autônoma, com HTML, CSS, JavaScript e imagens incorporados; não requer internet, npm ou servidor. Se o navegador corporativo bloquear arquivos locais, utilize um navegador autorizado ou um servidor local de desenvolvimento. A demonstração não é um build Astro: é a versão de apresentação testada com o mesmo desenho e interações básicas. Não publique esse arquivo como site comercial definitivo.

## Desenvolver a versão Astro

Pré-requisitos: Node.js compatível com as dependências (22.12+ na configuração inicial), npm, VS Code e Git. Na pasta raiz do projeto:

```bash
npm install
npm run dev
```

Abra a URL local exibida no terminal (normalmente http://localhost:4321).

```bash
npm run check
npm run build
npm run preview
npx playwright install chromium
npm test
```

A saída estática será `dist/`. Não publicar ainda. A instalação de npm foi bloqueada por falha de DNS no ambiente de criação; portanto, a instalação, o build Astro, a verificação de tipos e os testes Node ainda precisam ser executados. Não há lockfile; gerar, revisar e versionar `package-lock.json` após resolver dependências e verificar a compatibilidade e os avisos de segurança atuais. Não usar versões antigas/vulneráveis só porque constam no scaffold; verificar advisories e atualizar antes do deploy. Não foi realizada análise de dependências instalada.

## Estrutura

```
aplica-telecom/
  demo/index.html                 # protótipo autônomo testado
  public/assets/logo.png          # marca fornecida, adaptada para fundo transparente
  public/assets/hero.svg          # ilustração vetorial original, conceitual
  public/robots.txt               # impedir indexação do protótipo (não é controle de acesso)
  src/components/                 # seções Astro: Header, Hero, Plans, Coverage,
                                  # Benefits, News, Support, Footer, Dialogs
    MotionIndicator.tsx            # microanimação React/Motion (a validar no build)
  src/data/plans.json              # exemplos, fonte dos cards no Astro
  src/layouts/Base.astro           # documento base e metadados
  src/pages/index.astro            # página única da V0.1
  src/scripts/interactions.js      # interações DOM simples e testadas no HTML
  src/styles/global.css            # entrada Tailwind 4 + CSS
  src/styles/site.css              # design tokens, responsividade e movimento reduzido
  docs/                            # escopo, proposta, requisitos e evidências
  tests/                           # testes Playwright propostos para o build Astro
  astro.config.mjs
  package.json
  tsconfig.json
  playwright.config.ts
  .gitignore
```

A versão final deverá centralizar cidades, contatos, links, ofertas, benefícios, notícias e dados legais em arquivos de dados tipados (ou em CMS se contratado), ampliar o roteamento e adicionar integrações somente após confirmação. Não usar o JSON de exemplo como ofertas reais. A demonstração não tem CMS, backend, autenticação nem banco de dados. Na versão fonte, React/Motion entra apenas como ilha decorativa; o restante é Astro/HTML, CSS e JavaScript. Tailwind está configurado, mas o layout desta fase usa CSS próprio. TypeScript é usado no componente React e configuração de testes; o controlador básico ainda está em JavaScript. A cópia offline deve ser regenerada/revisada se a fonte mudar: não é sincronizada automaticamente.

## Documentos

- `docs/ESCOPO-E-ARQUITETURA.md`: requisitos, módulos e critérios de aceite.
- `docs/PROPOSTA-COMERCIAL.md`: sugestão de orçamento e limites de escopo.
- `docs/CHECKLIST-PUBLICACAO.md`: auditoria, conformidade, deploy e pendências.
- `docs/QA-DEMONSTRACAO.md`: testes realizados e limitações.

Referência de funcionalidades: https://ateltelecom.com.br/ (não copiar textos, imagens ou marca).
