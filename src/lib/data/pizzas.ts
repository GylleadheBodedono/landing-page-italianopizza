export type Pizza = {
  num: string;
  name: string;
  descr: string;
  tags?: string[];
  img: string;
};

export const classicos: Pizza[] = [
  {
    num: 'N. 01',
    name: 'Portuguesa',
    tags: ['ovo', 'ervilha'],
    img: '/assets/pizzas/pizza-portuguesa.jpg',
    descr:
      'Muçarela, presunto, ovo, cebola, ervilha e azeitona. O clássico brasileiro feito com farinha italiana.',
  },
  {
    num: 'N. 02',
    name: 'Calabresa',
    tags: ['picante'],
    img: '/assets/pizzas/pizza-calabresa.jpg',
    descr:
      'Calabresa artesanal de cura lenta, cebola roxa em fatias finas e azeitonas pretas.',
  },
  {
    num: 'N. 03',
    name: '4 Queijos',
    tags: ['vegetariana'],
    img: '/assets/pizzas/pizza-4queijos.jpg',
    descr:
      'Muçarela importada, provolone, parmesão e gorgonzola sobre molho de tomate San Marzano.',
  },
];

export const speciale: Pizza[] = [
  {
    num: 'S. 01',
    name: 'Barbecue',
    tags: ['bacon', 'autoral'],
    img: '/assets/pizzas/pizza-barbecue.jpg',
    descr:
      'Costela desfiada, molho barbecue artesanal, cebola roxa caramelizada e crocante de bacon.',
  },
  {
    num: 'S. 02',
    name: 'Boscaiola',
    tags: ['parma', 'cogumelos'],
    img: '/assets/pizzas/pizza-boscoiola.jpg',
    descr:
      'Presunto de Parma, mix de cogumelos salteados, parmesão envelhecido e rúcula fresca.',
  },
  {
    num: 'S. 03',
    name: 'Parrilla',
    tags: ['filé', 'burrata'],
    img: '/assets/pizzas/pizza-parrilla.jpg',
    descr:
      'Filé mignon na parrilla, chimichurri, rúcula, tomate confit e uma generosa burrata italiana ao centro.',
  },
];

export type Doce = {
  n: string;
  t: string;
  d: string;
  img: string;
};

export const doces: Doce[] = [
  {
    n: 'D.01',
    t: 'Brownie',
    d: 'Pedaços de brownie de chocolate belga, calda de doce de leite e flor de sal.',
    img: '/assets/doces/doce-brownie.jpg',
  },
  {
    n: 'D.02',
    t: 'Cartola',
    d: 'Banana caramelizada, queijo coalho, açúcar e canela em pó. Pernambuco no forno.',
    img: '/assets/doces/doce-cartola.jpg',
  },
  {
    n: 'D.03',
    t: 'Doce de Leite',
    d: 'Doce de leite argentino, lascas de amêndoa torrada e raspas de chocolate branco.',
    img: '/assets/doces/doce-delicia.jpg',
  },
];
