export type Unit = {
  name: string;
  addr: string;
  hours: string;
  phone: string;
};

// TODO: dados reais
export const units: Unit[] = [
  {
    name: 'Afogados',
    addr: 'Av. Recife, 2891',
    hours: 'Ter–Dom · 18h–23h30',
    phone: '(81) 3081-0000',
  },
  {
    name: 'Guararapes',
    addr: 'Av. Domingos Ferreira, 1410',
    hours: 'Ter–Dom · 18h–23h30',
    phone: '(81) 3082-0000',
  },
  {
    name: 'Olinda',
    addr: 'Av. Min. Marcos Freire, 220',
    hours: 'Ter–Dom · 18h–00h',
    phone: '(81) 3083-0000',
  },
];
