# QA — versão demonstrativa 0.1

## Verificado no HTML autônomo
Em Chromium headless, via Playwright Python, carregando o conteúdo do arquivo diretamente no documento do navegador (navegação file:// e localhost bloqueada por política do ambiente). Viewports 1440×900, 390×844 e 320×740; preferência de movimento reduzido ativada.

- Renderização do título; sem overflow horizontal nos três tamanhos.
- Três cards residenciais e três empresariais alternados corretamente.
- Seletor de cidade: Juru, alteração para Tavares, atualização do rótulo e contexto do detalhe do plano.
- Modais informativos, fechamento por Escape, FAQ expansível, menu mobile e modal de cookies.
- Sem erros JavaScript ou requisições HTTP(S) externas observadas nos fluxos testados.
- Inspeção visual de desktop e mobile; corrigido atraso de animação quando movimento reduzido é solicitado.
- CSP por hashes no HTML autônomo e sem formulário, persistência, scripts externos ou analytics. O CSP de produção precisa ser definido separadamente.

## Limites
Não foi testada abertura direta via file:// nem por servidor real nesta sessão devido à política do navegador. O arquivo é autocontido. A fonte Astro não pôde ser instalada ou compilada por falha de DNS npm (EAI_AGAIN); a versão HTML não é build Astro. React/Motion e Tailwind estão configurados na fonte, mas não instalados, compilados ou testados. Sem lockfile. O protótipo usa HTML/CSS/JS, imagens incorporadas, seleção de cidade apenas local e conteúdo fictício explicitamente marcado. Não há redirecionamentos oficiais, páginas internas independentes, CMS, backend, autenticação ou APIs. Não há teste em Safari/Firefox ou celular real, auditoria WCAG, teste de penetração, Lighthouse, auditoria de dependências ou certificação jurídica. Nenhuma mudança em aplica.net.br. A logo foi adaptada a fundo transparente; solicitar arquivo vetorial original para produção.

Status: **apto a avaliação visual privada, não a produção comercial.**
