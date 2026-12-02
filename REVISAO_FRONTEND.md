# Revisão local do portal de garantias

## Executar

1. Instale Node.js e execute `npm.cmd ci --prefix server` na raiz do projeto.
2. Execute `powershell -ExecutionPolicy Bypass -File .\run_review.ps1`.
3. Acesse `http://127.0.0.1:3101/`.

O script copia a base incluída no projeto para `review_data/` na primeira execução. As alterações e uploads da revisão ficam nessa cópia. A sincronização com Supabase é desativada e o servidor escuta somente em `127.0.0.1`. Não use essa base para produção. Para reiniciar os dados da revisão, remova `review_data/` com o servidor desligado.

## Ajustes feitos

- Busca global por protocolo, cliente, código da peça e série, com filtros e posição da lista preservados ao abrir e voltar de um detalhe.
- Estado vazio diferente de busca sem resultados e aviso de falha de carregamento com nova tentativa.
- Assistente de cadastro com campos fiscais e veiculares explícitos, ajuda junto de P/N e S/N, validação no campo, foco no primeiro erro, revisão antes do registro, botão bloqueado durante o envio e protocolo obtido da resposta do servidor.
- Dados fictícios removidos de NF, datas, valores, pareceres e rastreamento nos fluxos alterados. Produto exige linha e tipo oficiais; triagem, bancada, coleta, entrega e recebimento exigem dados reais.
- Upload com nomes, andamento percentual por arquivo quando disponível, repetição após falha, pré-visualização de vídeo e foto original/marcada. Comprovantes de coleta e entrega aceitam PDF ou imagem.
- Editor de fotos na etapa de evidências: desenho com mouse ou toque, traço sólido com espessura ajustável, vermelho ou amarelo, desfazer e limpar. O envio com marcação salva a foto original e uma cópia PNG marcada para comparação. Vídeos seguem pelo envio normal.
- Assinatura desenhada com mouse ou toque no perfil de cada analista e administrador operacional. A assinatura é salva no usuário autenticado, não pode ser atribuída pelo administrador a outra pessoa e é capturada junto com o ID do emissor no laudo. O servidor impede emissão sem assinatura PNG pessoal; não usa mais uma assinatura padrão compartilhada.
- Navegação móvel restaurada, foco visível, rótulos de campos e foco contido nos modais.
- Cadastro administrativo enxuto: nome, e-mail e função/área de acesso em primeiro plano; senha provisória aleatória com cópia após sucesso; configurações avançadas recolhidas. As antigas contas demonstrativas foram removidas da tela de login e do painel como atalhos; o administrador atribui os perfis de Qualidade, Distribuidor, Transportadora ou Administrador Operacional ao cadastrar cada usuário. Distribuidores e transportadoras são vinculados por listas reais de organizações disponíveis apenas ao administrador principal.
- Acesso de gestão de usuários restrito no backend ao administrador principal configurado por `USER_ADMIN_ID` (padrão `usr_admin_0001`). Outros usuários `ADMIN` têm acesso operacional, mas não listam, criam, editam funções nem ativam contas. Na interface, `can_manage_users` recebido do servidor define a tela inicial e o painel administrativo. O servidor também impede que o administrador principal se desative ou retire de si mesmo o perfil principal.
- Mensagens distintas para falha de rede, sessão expirada e falta de permissão. Ocorrência logística e correção fiscal exigem descrição real; falhas são mostradas no formulário e sucesso só aparece após resposta da API. O relogin automático com contas de demonstração após erro 403 foi removido.

## Verificações

- `node server/scripts/validate_syntax.js`: passou, 38 arquivos sem erros de sintaxe.
- `npm.cmd --prefix server run test:all` com `NODE_ENV=test`, `SKIP_SUPABASE_SYNC=true`, `DB_FILE` e `UPLOAD_DIR` temporários: passou integralmente.
- A rota pública de troca para usuários de demonstração foi removida. A nova lista `GET /api/users/access-options` exige autorização do administrador principal e retorna apenas campos mínimos para vínculos.
- Os testes automatizados exercitam os perfis, regras fiscais, SLA, criação, NF, transporte, recebimento, laudo e RBAC via API.
- No navegador integrado, foram conferidos os quatro perfis, estados vazios e de busca sem resultados, validação e foco do assistente, cadastro completo, upload, protocolo retornado pelo servidor e detalhe da garantia. Em 390, 1366 e 1920 px, não houve rolagem horizontal. A data de compra exibida no detalhe corresponde à data informada.
- O editor foi conferido no navegador integrado com uma foto de exemplo: desenho por ponteiro, desfazer, envio da foto original e da marcada e exibição das duas evidências no detalhe da garantia local `BW-2026-0002`. O mesmo manipulador de eventos `pointer` atende toque e mouse; a interação física em aparelho com tela sensível ao toque ainda deve ser conferida no dispositivo de destino. Depois desse teste, o controle de opacidade foi removido a pedido do usuário e o traço passou a ser sólido.

## Registro da revisão

Durante a primeira verificação manual do upload, uma execução anterior do servidor enviou uma foto de exemplo para o armazenamento remoto configurado. O objeto foi criado no caminho `uploads/1795043285977-01_vista_geral_turbocompressor.jpg` do projeto Supabase configurado. Ele não está associado à garantia de teste. A execução local foi corrigida para impedir novos uploads remotos quando `SKIP_SUPABASE_SYNC=true`; a foto usada no cadastro de teste foi reenviada ao armazenamento local. O objeto remoto precisa ser removido pelo administrador desse armazenamento, pois este projeto não oferece uma operação segura de exclusão desse objeto.

## Dependências e pendências

1. **Alta:** o backend ainda gera rastreamento de coleta ou devolução quando a API recebe campos vazios. Deve rejeitar a operação sem código real e comprovantes exigidos, sem criar valores. Endpoints: `POST /api/transportadora/shipments/:id/confirmar-coleta` e `POST /api/qualidade/warranties/:id/devolucao`.
2. **Alta:** não há endpoint de rascunho nem exclusão de arquivo enviado. O assistente conserva os dados apenas em memória durante a sessão atual; sair ou recarregar perde o preenchimento. Arquivos enviados e desvinculados antes do registro podem permanecer no armazenamento. Requer persistência de rascunho no servidor e exclusão autorizada de anexo.
3. **Média:** o backend aceita datas fiscais ausentes e pode substituí-las pela data atual em `POST /api/fornecedor/warranties`. Deve validar os campos obrigatórios também no servidor e preservar ausência real.
4. **Média:** revisar os outros formulários de logística e qualidade quanto a valores padrão e comprovantes. A interface foi atualizada sem alterar contratos de API; permanecem dependências de validação no backend listadas acima.

O arquivo `caio-oliveira-portal-garantias.html` na raiz é um protótipo separado. A entrada servida pelo Express é `server/public/index.html`, com os acessos diretos `/login`, `/fornecedor`, `/qualidade` e `/transportadora`.


## Estado final da rodada atual

As faixas de SLA na interface e serviço foram alinhadas ao GUIA_DESENVOLVIMENTO.md (crítico de 1 a 4 dias, estourado a partir de zero). O tempo médio usa datas reais de recebimento físico e laudo. O custo liquidado soma somente garantias com crédito gerado. A tela de coleta mantém status separados para comprovantes de retirada e entrega.

Os endpoints ainda podem gerar rastreamentos ou protocolos fictícios quando chamados diretamente sem dados; rotas de NF também podem substituir datas ausentes. A interface impede esses envios, mas a validação definitiva deve ocorrer no backend.

## Complemento desta rodada (2026-11-18)

### Recuperação de acesso e redefinição pelo administrador

A tela agora usa um botão acessível e informa que o usuário deve pedir diretamente ao administrador a redefinição em **Gestão de Usuários**. A interface deixa claro que esse pedido ainda **não aparece automaticamente** no painel. O administrador principal já pode redefinir a senha na edição do usuário existente; a senha deve ser comunicada por canal corporativo verificado e não deve ser exibida em listagem ou enviada em texto pelo novo fluxo.

Não existe rota de solicitação de recuperação no backend. Para que o pedido chegue à fila do administrador, propõe-se:

- `POST /api/auth/password-reset-requests` sem autenticação, entrada `{ "login_or_email": "..." }`, resposta genérica `{ "request_received": true }` independentemente de a conta existir. O servidor deve limitar tentativas, deduplicar pedidos pendentes e persistir somente identidade resolvida, horário e status; nunca senha.
- `GET /api/users/password-reset-requests` apenas para o administrador principal, devolvendo solicitações pendentes com ID, usuário resolvido, data e status.
- `POST /api/users/password-reset-requests/:id/resolve` apenas para o administrador principal, fechando o pedido após contato verificado e redefinição via fluxo administrativo já existente. Não retornar a nova senha pela fila.

Até essa API ser implementada, a experiência continua manual e não há confirmação de que o administrador recebeu o pedido. O login apresenta essa limitação sem fingir que o protocolo foi aberto.

### Rascunho e limites de recuperação

Não foi encontrado endpoint de salvamento/retomada de rascunho. O frontend mantém o estado ao trocar de etapa e após falha enquanto a aba permanece aberta, avisa antes da navegação interna e do fechamento/recarregamento e permite descartar explicitamente. Não grava dados pessoais, documentos, tokens ou imagens no armazenamento local. Para recuperar após fechar o navegador, o backend precisará oferecer `PUT /api/fornecedor/warranties/drafts/:id` e `GET /api/fornecedor/warranties/drafts/:id` (ou contrato equivalente), autenticados, vinculados ao usuário/tenant e com expiração e exclusão. Essa dependência é necessária para recuperação entre sessões.

### Ambiente, execução e credenciais

Para revisão local, execute `npm.cmd ci --prefix server` e `powershell -ExecutionPolicy Bypass -File .\run_review.ps1`. O script usa cópia isolada de `server/db/borgwarner_garantias.json`, diretório `review_data/uploads`, endereço `127.0.0.1`, sincronização Supabase desligada e uma chave JWT efêmera para a execução. Não requer segredo de Supabase para esse modo. `review_data/` não deve ser distribuído.

Para outro ambiente, configure `PORT`, `JWT_SECRET` (segredo aleatório forte), `USER_ADMIN_ID` e, quando o armazenamento/Supabase for usado, `SUPABASE_URL`, `SUPABASE_KEY`, `SUPABASE_BUCKET`. Para isolamento local/CI também existem `DB_FILE`, `UPLOAD_DIR`, `LISTEN_HOST` e `SKIP_SUPABASE_SYNC=true`. Os valores são fornecidos pelo operador; nenhum segredo deve ser salvo no repositório. Fora do modo de desenvolvimento, o servidor agora recusa iniciar sem `JWT_SECRET`.

Os dados iniciais vêm da base JSON de demonstração incluída em `server/db/borgwarner_garantias.json`; ela contém contas e registros de teste e não deve ser usada como base operacional. O script de revisão copia essa base para `review_data/` e preserva o original.

### Verificação desta rodada

- AST: executado após as alterações; registrar aqui o resultado final antes da entrega.
- Suíte `npm.cmd --prefix server run test:all`: a primeira execução foi iniciada com caminhos temporários isolados, mas o ambiente bloqueou a conexão local de teste (`EACCES` ao conectar a `localhost:3099`). Portanto, a suíte não está aprovada nesta rodada; executar em ambiente que permita bind/conexão local.
- Navegador: registrar somente os fluxos efetivamente conferidos nesta rodada; verificações descritas nas seções anteriores pertencem à revisão anterior.

## Validação complementada em 2026-11-18

A validação solicitada nesta rodada foi repetida a partir da cópia extraída do novo ZIP. O validador AST encontrou 38 arquivos JS/HTML sem erro. A suíte `npm.cmd --prefix server run test:all` passou por completo na cópia: API, novas funções, jornadas end-to-end, 2.000 requisições de concorrência e funções interativas. Como o ZIP exclui `node_modules`, para essa execução as dependências já disponíveis na pasta do projeto foram copiadas apenas para a extração temporária de verificação; `npm ci --offline` não foi possível por falta de pacote `xml-naming` no cache. A suíte usou `NODE_ENV=test`, `SKIP_SUPABASE_SYNC=true`, `JWT_SECRET` local e caminhos temporários de banco/upload.

A tela de esqueci senha foi ajustada para botão acessível, com aviso via modal do portal e orientação manual honesta. O administrador pode redefinir a senha pela edição do usuário. Ainda não existe fila de solicitações visível para o administrador: contrato proposto acima depende de implementação do backend.

A conferência visual da cópia final está registrada na seção “Evidência visual da cópia final” abaixo; os relatórios anteriores permanecem identificados como verificações de rodadas passadas.

### Evidência visual da cópia final

No navegador integrado, a versão do ZIP extraído foi servida localmente em loopback com base e uploads temporários e Supabase desligado. Em viewport compacto de 587 × 710 px, o login ficou em coluna única. O modal de recuperação exibiu a orientação manual sem corte; a tecla Escape fechou o diálogo e devolveu o foco ao botão “Esqueci minha senha”. A captura do modal foi mostrada na conversa. Não houve teste em aparelho físico, toque real, viewport de 390 px ou leitor de tela.
