# Avaliação de Frontend e UX

**Situação:** versão local refinada, pronta para revisão guiada e integração. Não publicar em produção ainda. A avaliação é qualitativa; não houve rodada com funcionários reais. A suíte de API aprovada não substitui teste de usabilidade e acessibilidade.

## Entregue

- Assistente de garantia com etapas claras, dados fiscais sem valores inventados, linha/tipo oficial do produto, validação junto aos campos, foco no primeiro erro, revisão final e bloqueio de envio repetido.
- Cadastro de usuários no painel inicial do administrador simplificado para nome, e-mail e função/área de acesso; senha provisória gerada e mostrada após confirmação do servidor, com campos complementares em opções adicionais. Os atalhos de contas demonstrativas foram removidos do login e do painel; seus usos agora correspondem a perfis atribuíveis pelo administrador, com vínculo selecionado em listas reais de distribuidores e transportadoras.
- Acesso superior reservado ao administrador principal, configurado por `USER_ADMIN_ID` (padrão `usr_admin_0001`). Somente essa conta cria usuários, troca perfis e ativa/desativa acessos. Outros usuários com perfil `ADMIN` mantêm acesso operacional amplo, mas não gerenciam contas.
- Busca global, estados distintos para vazio, busca sem resultado e erro de carregamento; detalhe com situação, próxima ação e responsável.
- Anexos com andamento e repetição após falha; pré-visualização de vídeo; foto original e marcada. No editor, desenho com mouse ou toque, espessura e cor configuráveis e traço sólido, sem opção de opacidade.
- Analistas de Qualidade e Administradores Operacionais podem desenhar assinatura no próprio perfil. A API grava a assinatura associada ao usuário e exige essa imagem pessoal antes de emitir o laudo; assinatura padrão compartilhada e edição pelo administrador de assinatura alheia foram removidas.
- Fluxos de qualidade, transporte e recebimento pedem os dados reais antes de confirmar. Ocorrência e correção fiscal não exibem sucesso quando a API falha.
- Layout adaptável, foco visível, rótulos, mensagens acessíveis e modais com rolagem. Execução local isolada por `run_review.ps1`.

## Cobertura e limites

| Área | Estado | Observação |
| --- | --- | --- |
| Perfis e painéis | Parcial | Fornecedor, qualidade, transportadora e administrador foram acessados; nem todas as ações foram repetidas manualmente nesta rodada. |
| Cadastro e anexos | Avançado | Cadastro e upload foram conferidos no navegador integrado; rascunho não persiste ao recarregar. |
| Busca e acompanhamento | Avançado | Busca, detalhe, situação e próximo responsável foram conferidos. |
| Responsividade | Parcial | Verificada anteriormente em 390, 1366 e 1920 px. Falta toque físico em celular. |
| Acessibilidade | Parcial | Rótulos, foco e modais foram ajustados; contraste integral, leitor de tela e teclado em todas as ações não foram auditados. |
| Erros | Parcial | Erros de API mostram orientação e preservam a tela em fluxos corrigidos; rede, sessão expirada e todos os cenários de recuperação não foram simulados manualmente. |
| Evidências visuais | Parcial | Telas foram inspecionadas no navegador integrado. Não foi arquivado conjunto de capturas antes/depois. |

## Pendências prioritárias

1. **Backend:** validar no servidor campos operacionais e datas fiscais obrigatórios. Algumas rotas ainda geram valores fallback se chamadas diretamente com dados ausentes. Veja `REVISAO_FRONTEND.md` para endpoints.
2. **Rascunho e arquivos:** implementar persistência segura de rascunho e exclusão autorizada de anexos já enviados, para evitar perda de preenchimento e arquivos órfãos.
3. **Armazenamento:** um upload de teste anterior ao isolamento criou um objeto remoto órfão. O caminho consta em `REVISAO_FRONTEND.md` e precisa ser removido pelo administrador do armazenamento.
4. **UX final:** concluir revisão de contraste, leitor de tela, teclado, falhas de rede e sessão com usuários da operação; salvar imagens antes/depois.
5. **Cadastro de contas externas:** o administrador seleciona distribuidores e transportadoras nas listas carregadas do cadastro; estas opções são restritas à conta de administrador principal.
6. **Permissões sob medida:** hoje a autorização usa quatro perfis predefinidos. Permissões independentes por ação exigem modelo de autorização e validação no backend; a interface não simula controles que o servidor não aplica.
7. **Confirmações:** nesta rodada a busca no frontend servido não encontrou `alert()`/`confirm()` nativos. Ações críticas usam modal e mensagens do sistema; a suíte automatizada não cobre toda interação visual manual.

## Verificações finais

- `node server/scripts/validate_syntax.js`: 38 arquivos inspecionados, sem erro.
- `npm.cmd --prefix server run test:all`: passou integralmente, inclusive fluxos E2E, RBAC e concorrência. Executado com banco e uploads temporários e `SKIP_SUPABASE_SYNC=true`.
- A suíte inclui verificação de bloqueio de listagem e cadastro para um segundo usuário `ADMIN`, e confirmação de que ele mantém acesso operacional. O administrador principal também não pode desativar o próprio acesso.
- Painel local aberto e conferido no navegador integrado. O editor de foto e cadastro haviam sido inspecionados em etapas anteriores desta revisão.

## Executar

1. Na pasta do projeto, instale dependências com `npm.cmd ci --prefix server`.
2. Execute `powershell -ExecutionPolicy Bypass -File .\run_review.ps1`.
3. Abra `http://127.0.0.1:3101/`.

O script mantém base e uploads em `review_data/`, escuta apenas em loopback e desativa sincronização com Supabase. Esta versão é para revisão e integração local.

## Atualização desta rodada — 2026-11-18

A pesquisa por chamadas nativas encontrou zero `alert()`/`confirm()` no frontend servido. Mensagens, confirmações de ações críticas e reautenticação por sessão expirada usam componentes consistentes; anexos feitos pelas rotas de URL assinada e multipart preservam o arquivo e permitem nova tentativa de autenticação. Os campos do assistente permanecem em memória e há confirmação para navegação interna e fechamento.

**Recuperação de senha:** o acesso “Esqueci minha senha” não cria pedido no servidor. O portal orienta o funcionário a falar com o administrador, que consegue redefinir a senha em Gestão de Usuários. A exigência de o pedido aparecer no painel depende dos endpoints propostos em `REVISAO_FRONTEND.md`; não declare ao usuário que a solicitação foi enviada antes dessa integração.

**Validação nesta rodada a partir do ZIP extraído:** AST: 38 arquivos, zero erros. `npm.cmd --prefix server run test:all`: concluído com aprovação integral; inclui 2.000 chamadas concorrentes e cinco etapas automatizadas. Executado com estado temporário e Supabase desligado. `npm ci --offline` não foi possível por ausência de `xml-naming` no cache; as dependências locais existentes foram copiadas somente para a pasta temporária de validação. O ZIP continua sem `node_modules`.

**Pacote:** `garantiaborgwarner-entrega-ux-final.zip`, com caminhos internos preservados. Exclui `.env*`, `node_modules`, diretórios de revisão, PDF individual com número de série, protótipo HTML antigo e imagens geradas raiz não referenciadas. Mantém os materiais operacionais (instrução fiscal PDF, planilha XLS, documentos do projeto e fotos servidas em `server/public/photos`). O JSON incluído é base de demonstração; o script de revisão copia para `review_data/`.

## Conferência visual desta rodada

No navegador integrado, a cópia final extraída foi aberta em viewport compacto de 587 × 710 px. A tela de login mudou para coluna única com marca compacta; o botão de recuperação abriu um modal legível sem sair da área visível. Escape fechou o modal e devolveu foco ao botão de origem. A captura do modal foi exibida no histórico desta conversa. Essa verificação é de viewport simulado; não foi feita em aparelho celular físico, leitor de tela nem em largura de 390 px nesta rodada.
