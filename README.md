# PSN Store

Uma cópia da PlayStation Store feita para praticar Angular.

O projeto mostra uma vitrine de jogos em cards, com capa, nome, plataforma e preço. Os dados são fixos (mockados) e não há backend.

> Projeto de estudo, sem fins comerciais e sem ligação com a Sony ou a PlayStation.

## O que é praticado

- Componentes standalone e composição (`Card`, `CardLabel`, `CardPricing`)
- Comunicação entre componentes com `@Input`
- Renderização de listas com `@for`
- Rotas com Angular Router (`/` loja e `/sobre`)
- CSS por componente

## Estrutura

```
src/app/
├── components/
│   ├── card/          # card do jogo, com card-label e card-pricing
│   └── menu-bar/      # barra de navegação
├── data/
│   └── games.ts       # lista mockada de jogos
└── pages/
    ├── home/          # vitrine com os cards
    └── about/         # página "Sobre o projeto"
```

Para adicionar ou alterar jogos, edite `src/app/data/games.ts`. As imagens ficam em `public/assets/`.

## Como rodar

```bash
npm install
npm start
```

Depois abra `http://localhost:4200/`.

## Build

```bash
npm run build
```

O resultado vai para `dist/store`.
