# Maré Boa — Viagem para Ubatuba

Site institucional em **HTML, CSS e JavaScript puros** (sem frameworks), responsivo para celular, tablet e computador.

## Páginas
- `index.html`: início, dados da viagem, o que está incluso, benefícios, roteiro e dúvidas.
- `inscricao.html`: formulário de inscrição com validação do navegador.
- `css/estilo.css`: todos os estilos e a responsividade.
- `css/icones.css`: ícones em SVG.
- `js/site.js`: contagem regressiva, simulador de valor, total do formulário e menu do celular.

Sem JavaScript o site continua funcionando; só os recursos extras deixam de aparecer.

## Como abrir
Abra o `index.html` no navegador. É preciso internet para carregar as fotos (Unsplash) e as fontes (Google Fonts); sem internet aparecem cores e fontes substitutas.

## Antes de publicar
1. Em `inscricao.html`, troque `contato@mareboa.example` pelo e-mail real que receberá as inscrições. O formulário abre o programa de e-mail do visitante com os dados preenchidos.
2. Troque o e-mail e o telefone fictícios do rodapé (nos dois arquivos HTML).
3. Confira se as fotos combinam com cada seção, ou use as suas.

## Dados fictícios
Destino Ubatuba (SP), 12 a 15 de março de 2027, R$ 699,00 por pessoa, transporte e hospedagem incluídos. O site não vende pacotes nem recebe pagamentos.

## Publicar no GitHub Pages
Envie a pasta para um repositório, abra **Settings > Pages**, escolha a branch `main` e a pasta `/ (root)`.
