# Pequenos Guardiões das Águas

Site do projeto de extensão **Pequenos Guardiões das Águas: Cuidar hoje para não faltar amanhã**, desenvolvido para apresentar a iniciativa, divulgar as atividades realizadas e reunir registros das oficinas.

O projeto é realizado pelo IFAL – Campus Arapiraca, em parceria com o Instituto João de Barro e a comunidade quilombola da Vila Pau d'Arco, em Arapiraca – AL. A proposta trabalha a educação ambiental com crianças do Ensino Fundamental I, abordando a importância dos recursos hídricos e os cuidados necessários para preservar a água.

## Sobre o site

O site foi desenvolvido como uma página estática, com navegação simples e adaptada para computadores, tablets e celulares. Ele possui três áreas principais:

- **Início:** apresenta o projeto, sua proposta e algumas atividades em destaque.
- **Sobre:** reúne informações sobre a iniciativa, a parceria com a comunidade e a equipe responsável.
- **Oficinas:** apresenta os cartões das atividades. Cada cartão leva à página individual da oficina, com título, descrição e galeria de fotografias.

As páginas individuais das oficinas possuem carrosséis com navegação por setas e miniaturas. Quando há mais de uma fotografia, o carrossel também pode avançar automaticamente. A navegação automática é desativada para quem utiliza a preferência de redução de movimento do dispositivo.

## Tecnologias utilizadas

- **HTML5:** estrutura e conteúdo das páginas.
- **CSS3:** identidade visual, organização dos elementos e adaptação para diferentes tamanhos de tela.
- **JavaScript:** menu para dispositivos móveis, navegação dos carrosséis e atualização automática do ano no rodapé.
- **SVG:** arquivos vetoriais utilizados na marca e no ícone do site.

## Como executar localmente

1. Baixe e extraia a pasta do projeto.
2. Abra a pasta no Visual Studio Code ou em outro editor de sua preferência.
3. Abra o arquivo `index.html` no navegador.

Para facilitar a visualização durante as alterações, também é possível utilizar a extensão **Live Server** no Visual Studio Code: abra o `index.html` e clique em **Go Live** na barra inferior do editor.

Não há comandos de instalação ou inicialização de servidor de aplicação. O Live Server é apenas uma opção para visualizar as alterações automaticamente no navegador.

## Estrutura de pastas

```text
pequenos-guardioes-das-aguas/
├── index.html
├── sobre.html
├── oficinas.html
├── oficinas/
│   ├── oficina-abertura.html
│   ├── oficina-memoria.html
│   ├── oficina-ciclo-agua.html
│   ├── oficina-tintas-naturais.html
│   └── oficina-aula-campo.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── assets/
    ├── favicon.svg
    ├── logo-gota.svg
    ├── equipe/
    ├── ilustracoes/
    └── oficinas/
        ├── conversa-abertura/
        ├── jogo-memoria-animais-aquaticos/
        ├── ciclo-da-agua/
        ├── tintas-naturais/
        └── aula-campo-agua-plantas/
```

## Oficinas disponíveis

As páginas individuais e suas respectivas pastas de fotografias são:

| Oficina | Página | Pasta das fotografias | Quantidade de fotos |
|---|---|---|---:|
| Conversa de abertura sobre a água | `oficinas/oficina-abertura.html` | `assets/oficinas/conversa-abertura/` | 28 |
| Jogo da memória e aprendizagem juntos | `oficinas/oficina-memoria.html` | `assets/oficinas/jogo-memoria-animais-aquaticos/` | 10 |
| Descobrindo o ciclo da água | `oficinas/oficina-ciclo-agua.html` | `assets/oficinas/ciclo-da-agua/` | 5 |
| Pintando a natureza: tintas naturais e consciência ambiental | `oficinas/oficina-tintas-naturais.html` | `assets/oficinas/tintas-naturais/` | 27 |
| Explorando a relação entre a água, as plantas e o meio ambiente | `oficinas/oficina-aula-campo.html` | `assets/oficinas/aula-campo-agua-plantas/` | 13 |

As galerias reúnem **83 fotografias** distribuídas entre as cinco oficinas.

## Onde fazer alterações

| O que deseja alterar | Arquivo ou pasta |
|---|---|
| Conteúdo e apresentação da página inicial | `index.html` |
| Informações do projeto e composição da equipe | `sobre.html` |
| Cartões e imagens de capa das oficinas | `oficinas.html` |
| Texto e galeria de uma oficina | Página correspondente dentro de `oficinas/` |
| Cores, fontes, espaçamentos e layout | `css/style.css` |
| Menu móvel, carrosséis e ano do rodapé | `js/main.js` |
| Símbolo da gota | `assets/logo-gota.svg` |
| Ícone exibido na aba do navegador | `assets/favicon.svg` |
| Fotografias dos integrantes | `assets/equipe/` |
| Ilustrações usadas nas páginas | `assets/ilustracoes/` |
| Fotografias das oficinas | `assets/oficinas/` |
