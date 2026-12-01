# APLiCA Telecom | escopo e arquitetura

Versão 0.1 — 01/12/2026 | Documento de trabalho, sujeito a aprovação

## Objetivo e premissas
Portal institucional e comercial para um provedor regional, inspirado nas funcionalidades públicas do site Atel Telecom (https://ateltelecom.com.br/): planos, seleção regional, serviços/aplicativos, blog, suporte e acesso externo à central do assinante. A identidade visual é própria da APLiCA (logo fornecido, roxo, amarelo e branco). Não copiar textos, ofertas, marca ou ativos do concorrente. Juru, Tavares e Quixaba são exemplos citados pelo cliente, não confirmação de cobertura. Não inventar contatos, preços, benefícios, depoimentos, números ou autorizações. O domínio está fora deste protótipo. A dependência dos aplicativos existentes exige validação prévia.

## Sitemap pretendido (produção — a aprovar)

| Rota | Finalidade | V0.1 |
|---|---|---|
| `/` | Home, CTA, destaques e atalhos | seção pronta no demo |
| `/planos` | Planos por categoria e cidade, condições oficiais | seção com exemplos e filtro |
| `/cidades` | Cidades atendidas | seleção de exemplos |
| `/cidades/[slug]` | Informações, planos, endereço e rotas por município | a desenvolver |
| `/beneficios` | Serviços, diferenciais e vantagens comprovadas | seção ilustrativa |
| `/promocoes` | Campanhas com vigência e regulamentos | seção ilustrativa |
| `/noticias` e `/noticias/[slug]` | Notícias e artigos oficiais | seção ilustrativa |
| `/sobre` | História, empresa e identidade | a desenvolver |
| `/aplicativos` | Links oficiais de apps | modal explicativo |
| `/atendimento` | Canais, FAQ e suporte | seção demonstrativa |
| `/privacidade` | Política de privacidade verdadeira | modal de pendência |
| `/termos` | Termos revisados | modal de pendência |
| `/cookies` | Inventário e preferências, se aplicável | modal informativo do demo |
| `/cancelamento-reembolso` | Direitos e procedimento conforme regras aplicáveis | modal de pendência |
| área do cliente / área restrita | links externos confirmados | modais sem redirecionamento |

A V0.1 é propositalmente uma página única; as rotas acima são propostas de expansão, não páginas implementadas.

## Arquitetura e escolhas
- Astro com saída estática para menor superfície de ataque e publicação flexível. HTML semântico; CSS próprio com tokens e Tailwind configurado; TypeScript nos componentes e dados tipados futuros; React em ilhas de interatividade necessárias; Motion para movimento selecionado. Não duplicar bibliotecas de animação sem justificativa.
- V0.1: conteúdo estático, dados ilustrativos de planos em JSON, DOM sem coleta ou persistência. Sem API, login, banco de dados ou formulário. A seleção de cidade fica em memória da página.
- Produção: catálogo central de dados validados, páginas locais geradas, links externos HTTPS com lista de destinos autorizados; considerar CMS se frequência de edição justificar. Conteúdo dinâmico não exige automaticamente banco próprio.
- Se existir formulário/API: validação e autorização no servidor, limites, antispam, proteção CSRF conforme arquitetura, dados mínimos, logs sanitizados, política de retenção e controle de acesso. Não incluir dados sensíveis em analytics, URL ou logs.
- Se existir admin: MFA, RBAC, sessões seguras, isolamento, trilha de auditoria, menor privilégio, verificação por recurso. Não substituir a área restrita existente sem escopo e análise.
- Hospedagem estática com HTTPS e headers adequados. Antes de DNS, fazer inventário de A/AAAA/CNAME/MX/TXT/CAA e subdomínios, TTL, e-mails, callbacks, deep links, API e webviews dos apps; preservar serviços existentes, planejar rollback e validar o ambiente. Não solicitar envio de senhas em mensagens.

## Modelo de conteúdo futuro
| Entidade | Campos essenciais a confirmar |
|---|---|
| Empresa | razão social, CNPJ, marca autorizada, endereço, canais, regularidade e responsável por conteúdo |
| Cidade | slug, município/UF, cobertura, endereço/unidade se existir, atendimento, link de rota |
| Plano | id, categoria, cidades, velocidade down/up, preço, taxas, benefícios, vigência, condições, disponibilidade e código/documento da oferta se exigido |
| Promoção | título, validade, condições, regulamento, imagem licenciada |
| Notícia | título, slug, resumo, conteúdo revisado, autor, data, imagem, licença e texto alternativo |
| Integração | finalidade, URL oficial, fornecedor, dados tratados, base legal, responsável e dependências |

## Design system
Tokens em `src/styles/site.css`: roxo #76146C, fundo escuro #29112F, amarelo #FFD447, fundo claro #F8F6F9, texto #24152D. Tonalidades de apoio escolhidas para o protótipo, sujeitas a aprovação. Tipografia de sistema (sem carregamento externo); logomarca fornecida em PNG transparente; hero SVG autoral, sem imagem de equipamento real. Cards, botões, ícones, grids, espaçamentos e foco consistentes. Movimento com transform/opacity e tempos moderados; respeitar prefers-reduced-motion. Evitar autoplay intrusivo, scroll hijacking e conteúdo inacessível sem efeitos.

## Fases e aceite
1. Demonstração privada: cliente valida direção visual, navegação, módulos e proposta.
2. Levantamento: confirmar conteúdo, cidades, planos, contatos, links, marca, contratos e dependências dos aplicativos; documentar escopo e quem aprova.
3. Implementação: páginas e dados reais; testes; documentação; configurações de segurança e privacidade reais; sem informações fictícias em produção.
4. Homologação: aprovar conteúdos, verificar links e apps, validar celular e desktop, testar teclado/leitor de tela e contrastes, SEO, acessibilidade WCAG 2.2 AA, segurança conforme ASVS/OWASP, desempenho e regras legais. Metas Core Web Vitals: LCP <= 2,5s, INP <= 200ms, CLS <= 0,1 (dados de campo no percentil 75 quando disponíveis; laboratório antes de publicar).
5. Publicação: backup, autorização e estratégia de rollback, DNS, TLS, smoke tests e monitoramento. Só retirar noindex após aprovação. Nunca usar robots.txt como controle de acesso.
6. Manutenção: alterações de conteúdo, atualizações, testes, disponibilidade, incidentes e backups conforme contrato.

## Referências técnicas
- Astro: https://docs.astro.build/en/guides/integrations-guide/react/ e https://docs.astro.build/en/guides/styling/
- Motion: https://motion.dev/
- OWASP: https://owasp.org/www-project-application-security-verification-standard/
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- Core Web Vitals: https://web.dev/articles/vitals
- ANPD: https://www.gov.br/anpd/pt-br
- Anatel: https://www.gov.br/anatel/pt-br
