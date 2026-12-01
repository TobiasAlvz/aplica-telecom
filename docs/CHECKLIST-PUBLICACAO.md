# Checklist mestre — liberação de produção

**Todos os itens abaixo são pendentes de verificação no ambiente definitivo, salvo as verificações limitadas do protótipo em QA-DEMONSTRACAO.md.** Registrar evidência, responsável, data e status (verificado / pendente / não aplicável com justificativa). Não confundir protótipo com produto auditado. Não publicar com falhas críticas ou requisitos legais relevantes não atendidos.

## Conteúdo e comercial
- [ ] CNPJ/razão social/dados e marca atualizados e confirmados; confirmar registro antes de usar ®.
- [ ] Planos, preços, velocidades, taxas, condições, benefícios, vigência, fidelidade, multas, cobertura, contratos e ofertas conforme regras aplicáveis da Anatel e CDC. Nada fictício em produção.
- [ ] Contatos, redes, cidades e endereços oficiais. Links testados. Autorizações, direitos autorais e licenças de ativos e dependências documentados.
- [ ] Sem avaliações falsas, números inventados ou alegações sem comprovação.
- [ ] Aprovação comercial formal, limites do escopo e responsável por conteúdo.

## Segurança (OWASP ASVS / Top 10, conforme risco)
- [ ] Modelo de ameaças, inventário de ativos e dependências, revisão do código e histórico do Git; scan de segredos, SAST e dependências, lockfile versionado.
- [ ] Nada de senhas, chaves privadas, tokens, CPF, dados pessoais reais ou arquivos privados no repositório/build/logs; rotacionar segredos expostos; variáveis privadas só no servidor.
- [ ] HTTPS/TLS, configurações seguras, debug desativado, erros públicos genéricos, logs internos sanitizados e alertas. Headers: CSP conforme recursos realmente utilizados, HSTS somente após confirmar HTTPS (subdomínios antes de includeSubDomains), X-Content-Type-Options, Referrer-Policy, Permissions-Policy, frame-ancestors e cache conforme conteúdo. Não confiar em meta CSP para frame-ancestors. Testar em ambiente real; não usar políticas permissivas sem justificativa.
- [ ] Caso exista backend: validação de entradas e regras no servidor, limites, autorização por requisição/recurso, queries parametrizadas, proteção contra XSS/SQLi/CSRF/IDOR/BOLA e demais ameaças aplicáveis, CORS restrito, rate limiting, respostas mínimas, antiabuso, logs auditáveis.
- [ ] Caso exista login/admin: MFA para admin, hash de senha seguro (Argon2id quando gerenciar credenciais), cookies de sessão seguros, revogação/expiração, recuperação segura, proteção de rotas por servidor, menor privilégio. Não implementar login se apenas houver links externos.
- [ ] Testes autorizados em homologação (por exemplo Semgrep/Gitleaks e ZAP conforme escopo), correção e reteste; nenhum resultado declarado sem execução.

## LGPD, consumidor e privacidade
- [ ] Inventário de dados, finalidade, base legal, minimização, retenção, descarte, fornecedores e transferências internacionais; canais e procedimentos de exercício de direitos, inclusive exclusão quando cabível; incidentes e responsabilidades.
- [ ] Política de privacidade, termos e condições de cancelamento/reembolso revisados e aprovados com a empresa; refletir operação e legislação brasileira efetiva (LGPD, CDC, Marco Civil, Decreto 7.962/2013, LBI, direitos autorais e Anatel conforme aplicabilidade). Revisão jurídica antes de publicar.
- [ ] Formulários somente quando necessários, rótulos claros, coleta mínima, aviso de finalidade, validação server-side e segurança. Não enviar dados identificáveis a analytics.
- [ ] Inventário de cookies/scripts/SDKs e integrações (Analytics, Maps, pixels etc.). Bloquear rastreadores não essenciais quando baseados em consentimento até autorização; rejeição tão simples quanto aceitar, preferências e revogação efetiva. Se não houver cookies opcionais, não criar banner enganoso. Testar rede antes/depois/rejeição/revogação.

## Acessibilidade e UX
- [ ] WCAG 2.2 AA: contraste, semântica, alt informativo ou vazio para decoração, foco, teclado, modais, menus, labels e mensagens; zoom/reflow, tamanho dos alvos, leitura por leitor de tela, movimento reduzido. Testes manuais e automáticos (axe/Lighthouse/NVDA ou equivalentes).
- [ ] Mobile e desktop; Chrome, Edge, Firefox, Safari/iOS e Android reais; telas estreitas, toque, zoom, conexão lenta, sem deslocamento lateral ou conteúdo sobreposto. Navegação, links, erros e retorno ao foco.
- [ ] Performance: LCP, INP, CLS e peso de JS/imagens; otimização e cache adequados, lazy loading de imagens abaixo da dobra, não bloquear conteúdo por animação. Avaliar com rede/dispositivo representativo. SEO técnico/local: meta, título, canonical, sitemap, robots, dados estruturados verdadeiros e páginas 404.

## Infraestrutura, apps e publicação
- [ ] Acessos autorizados, sem expor credenciais; confirmar titularidade/domínio, hospedagem, todos DNS e registros de e-mail, certificados, subdomínios, APIs, webhooks, URLs/deep links e dependências dos apps. Preservar serviços existentes; aprovação do responsável.
- [ ] Homologação separada, privada e protegida por acesso (noindex não é segurança). Backup e plano de rollback testados; estratégia de deploy e smoke tests.
- [ ] Testar a versão publicada e os apps, domínio, redirects, certificados, headers, logs e monitoramento. Remover noindex apenas na versão aprovada; não publicar protótipo ou conteúdo fictício.
- [ ] Documentação, evidências, aprovação formal e entrega; monitoramento e manutenção com escopo acordado.
