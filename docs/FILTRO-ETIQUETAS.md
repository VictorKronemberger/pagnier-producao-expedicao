# Etiquetas fora do painel de produção

Etiquetas e rótulos, identificados pela descrição, tipo ou grupo do Nomus, ficam fora das OPs e dos itens exibidos no painel. O filtro também se aplica ao cache anterior e às consultas de quantidades produzidas. Caixas, documentos e anotações manuais não são apagados; os itens comerciais originais continuam preservados para determinar a liberação do pedido.

A captura periódica não percorre mais o catálogo inteiro de produtos. Somente os produtos necessários aos pedidos e OPs visíveis são consultados individualmente. `--skus` também passa a atualizar apenas esses produtos, ignorando etiquetas já identificadas. As páginas gerais de pedidos e OPs ainda podem conter etiquetas na resposta do ERP; elas são descartadas do fluxo de produção.

Validação: `node scripts/check-nomus-labels.mjs`, `node scripts/check-nomus-bootstrap.mjs`, `node scripts/check-nomus-economy.mjs`, `npm test`, `npm run check` e `npm run build`.

O checkout Vercel é a origem atual. A instalação D1 antiga em `painel-producao/` não é substituída por esta versão.
