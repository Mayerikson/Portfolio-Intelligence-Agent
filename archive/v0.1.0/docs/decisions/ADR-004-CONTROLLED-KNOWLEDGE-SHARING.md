# ADR-004: Compartilhamento controlado de conhecimento

- Estado: Proposto para ratificação na revisão documental.
- Decisão proposta: compartilhar aprendizado apenas por abstrações sanitizadas, com proveniência e validação contextual.

## Contexto
Uma falha ou solução pode gerar aprendizado útil em outro projeto, mas compartilhamento bruto cria risco de vazamento e generalização indevida.

## Proposta
Registrar lição na origem; classificar sensibilidade; remover dados específicos e segredos; formular padrão generalizado; preservar referência e limites; avaliar aplicabilidade no destino; obter aprovação quando houver transferência entre domínios de acesso.

Se não for possível sanitizar ou determinar permissões, não compartilhar.
