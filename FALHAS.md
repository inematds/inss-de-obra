# Falhas

| data | o que quebrou | menor correção | tipo |
|---|---|---|---|
| 27/12/2026 | `node --test testes/` falha no Node 24 (trata a pasta como módulo) | usar `node --test`, que acha os `*.test.js` sozinho | infra |
