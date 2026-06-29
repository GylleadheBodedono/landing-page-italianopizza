// Apenas fotos de pizza completas (wood board + hedge bg, sem faixas pretas/texto).
// Removidos: hero-burrata (tinha texto + fundo preto) e doces (faixa preta na direita).
const base = [
  '/assets/pizzas/pizza-marguerita.jpg',
  '/assets/pizzas/pizza-portuguesa.jpg',
  '/assets/pizzas/pizza-calabresa.jpg',
  '/assets/pizzas/pizza-4queijos.jpg',
  '/assets/pizzas/pizza-boscoiola.jpg',
  '/assets/pizzas/pizza-barbecue.jpg',
  '/assets/pizzas/pizza-parrilla.jpg',
  '/assets/pizzas/pizza-frango-catupiry.jpg',
];

const shifts = [0, 3, 6, 1];

export const heroPool: string[] = shifts.flatMap((offset) =>
  Array.from({ length: 7 }, (_, i) => base[(offset + i) % base.length])
);
