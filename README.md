# Pequenos Guardiões das Águas

Site institucional do projeto **Pequenos Guardiões das Águas: Cuidar hoje para não faltar amanhã**, desenvolvido em HTML, CSS e JavaScript.

## Como executar

1. Extraia o arquivo ZIP.
2. Abra a pasta `guardioes-das-aguas-atualizado` no Visual Studio Code.
3. Abra `index.html` no navegador ou utilize a extensão Live Server.

O projeto não utiliza frameworks nem exige instalação de dependências.

## Estrutura

```text
guardioes-das-aguas-atualizado/
├── index.html
├── sobre.html
├── oficinas.html
├── oficinas/
│   ├── oficina-abertura.html
│   ├── oficina-arte.html
│   ├── oficina-jogos.html
│   ├── oficina-experimentos.html
│   ├── oficina-ecossistema.html
│   ├── oficina-reciclagem.html
│   ├── oficina-bingo.html
│   └── oficina-encerramento.html
├── css/style.css
├── js/main.js
└── assets/
    ├── favicon.svg
    ├── logo-gota.svg
    ├── equipe/
    └── ilustracoes/
```

## Onde editar

- `index.html`: página inicial.
- `sobre.html`: apresentação do projeto e equipe.
- `oficinas.html`: cartões das oficinas.
- `oficinas/`: conteúdo e galeria de cada oficina.
- `css/style.css`: identidade visual, cores, tipografia e responsividade.
- `js/main.js`: menu para celular e funcionamento dos carrosséis.
- `assets/logo-gota.svg`: símbolo de gota utilizado na identidade visual.
- `assets/favicon.svg`: ícone da aba do navegador.

## Fotografias da equipe

A pasta `assets/equipe/` contém retratos de demonstração para manter o layout completo. Substitua cada arquivo pela fotografia correspondente, mantendo o mesmo nome:

- `adriana.jpg`
- `barbara.jpg`
- `marilia.jpg`
- `luciane.jpg`
- `samila.jpg`

As fotografias de demonstração não identificam as integrantes reais. A troca pode ser feita sem alterar o HTML, desde que os nomes dos arquivos sejam mantidos.

## Imagens das oficinas

As ilustrações ficam em `assets/ilustracoes/`. Cada oficina possui duas imagens, usadas no carrossel. Para atualizar uma imagem, substitua o arquivo correspondente mantendo o nome. A navegação funciona pelas setas, pelas miniaturas e pela troca automática.

## Conteúdo

Os dados institucionais, objetivos e nomes da equipe foram organizados com base no documento do projeto enviado. As páginas de oficinas apresentam as atividades descritas na proposta, sem associá-las a meses ou a uma sequência de cronograma.
