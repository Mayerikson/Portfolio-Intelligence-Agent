# PostgreSQL 17 · recuperação e privilégios S0–S2

## Escopo

Baseline `8db55a96e785889244c5c8f9750e4b528c4b04a2`. Na homologação, uma parada após aquecer o pool encerrou a API com `57P01`. A conexão do runtime também usava o proprietário superusuário da trilha. A API agora mantém o processo HTTP em caso de erro assíncrono da conexão ociosa. Falha na confirmação do commit retorna `503 COMMIT_OUTCOME_UNKNOWN`. Consulte o estado persistido antes de reenviar uma mutação. O servidor não repete a escrita.

## Implantação local e atualização

1. Trabalhe com banco dedicado. Em uma atualização, pare a API e a rotina de retenção. Registre os proprietários e grants existentes. Faça `pg_dump -Fc` e restaure em outro banco com `pg_restore --exit-on-error`. Confira contagens, IDs e registros de migrations nesse ensaio. Mantenha o volume original.
2. Inicie o PostgreSQL com o usuário de bootstrap já configurado para o volume. Os campos `POSTGRES_USER` e `POSTGRES_PASSWORD` do Compose só inicializam um volume vazio. Nunca use o bootstrap na conexão HTTP. Use três senhas distintas e configure temporariamente `PIA_APP_DB_PASSWORD`, `PIA_MIGRATOR_DB_PASSWORD` e `PIA_RETENTION_DB_PASSWORD` por um mecanismo local de segredos. Execute `psql -X -v ON_ERROR_STOP=1 -f apps/api/operations/provision-roles.sql` com a conexão administrativa para o banco alvo. O provisionamento preserva papéis já existentes e não rotaciona senhas.
3. Configure `DATABASE_URL` para `pia_app`. Forneça a URL administrativa em `PIA_MIGRATION_DATABASE_URL` **somente ao comando** `npm run db:migrate` no primeiro cutover. A migration 0005 transfere ownership para `pia_migrator` e redefine o acesso aos objetos do PIA. Em seguida execute as migrations com a URL de `pia_migrator`. A repetição não deve reaplicar arquivos.
4. Inicie a API com apenas a credencial de `pia_app`. Verifique o principal efetivo, `/health/ready` e os fluxos autenticados. A credencial separada `PIA_RETENTION_DATABASE_URL` fica disponível somente à execução do CLI de retenção. `npm run audit:events -- purge --days 30` usa a função controlada. Confira a trilha em `npm run audit:events -- list`.
5. Revogue o uso da credencial antiga pelo runtime e faça a rotação pelo operador, quando aplicável. Preserve a administração de bootstrap restrita ao operador que mantém o banco.

`pia_audit_purger` é NOLOGIN e possui a função de retenção. Ela limita o prazo no banco, usa caminho de resolução restrito e grava o evento na mesma transação do DELETE. `pia_retention` executa a função por concessão explícita. O runtime pode inserir eventos normais e consultar a trilha. As roles privilegiadas e seus segredos não devem ser compartilhados com a API.

## Reversão

Se a etapa de migração falhar antes do commit, o runner mantém a revisão anterior. Se a verificação pós-cutover falhar, mantenha o serviço em manutenção e preserve o volume. Corrija ownership e grants com o administrador usando o inventário aprovado. Se precisar restaurar, use banco separado e compare as linhas gravadas após o backup antes de redirecionar o serviço. Não reabra a API com o superusuário legado. Não apague a entrada da migration nem edite as migrations 0001–0004.

## Evidências reproduzíveis

Execute `npm ci`, `npm run check` e `node scripts/verify-postgres-s0-s2.mjs` com Docker local. O script cria apenas um contêiner descartável com dados sintéticos e publica a porta somente em loopback. Ele registra o resultado da restauração, migração repetida, privilégios, atomicidade, recuperação e persistência. Para conservar o dump sintético local, defina `PIA_VALIDATION_BACKUP` para um novo arquivo fora do checkout. Ao terminar, o script para seu contêiner e conserva o volume. Nenhuma credencial precisa aparecer nas evidências.

O workflow de PR verifica PostgreSQL 17 no SHA de head do candidato, além do check de qualidade já existente. O resultado automatizado não fecha o aceite humano de S0–S2 ou o ADR-010.
