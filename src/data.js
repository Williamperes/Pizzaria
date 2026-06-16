export const storeConfig = {
  name: 'Bella Massa Pizzaria',
  slogan: 'Pizza artesanal, massa leve e entrega rápida.',
  phone: '(48) 99999-9999',
  whatsappNumber: '5548999999999',
  address: 'Rua das Pizzas, 123 - Centro',
  deliveryFee: 7,
  pickupDiscount: 0,
  discountPercent: 10,
  freeDeliveryFrom: 120,
  pixKey: 'bellamassa@pix.com.br',
  openingHours: 'Terça a domingo • 18h às 23h30'
};

export const categories = [
  { id: 'todas', label: 'Todas' },
  { id: 'tradicional', label: 'Tradicionais' },
  { id: 'especial', label: 'Especiais' },
  { id: 'doce', label: 'Doces' },
  { id: 'bebida', label: 'Bebidas' }
];

export const sizeOptions = [
  { id: 'P', label: 'Pequena', slices: '4 fatias', multiplier: 0.78 },
  { id: 'M', label: 'Média', slices: '6 fatias', multiplier: 0.9 },
  { id: 'G', label: 'Grande', slices: '8 fatias', multiplier: 1 },
  { id: 'GG', label: 'Família', slices: '12 fatias', multiplier: 1.35 }
];

export const extras = [
  { id: 'borda-catupiry', name: 'Borda de catupiry', price: 8 },
  { id: 'borda-cheddar', name: 'Borda de cheddar', price: 8 },
  { id: 'queijo-extra', name: 'Queijo extra', price: 6 },
  { id: 'cebola-caramelizada', name: 'Cebola caramelizada', price: 5 }
];

export const menuItems = [
  {
    id: 'mussarela',
    category: 'tradicional',
    name: 'Mussarela',
    description: 'Molho de tomate artesanal, mussarela, tomate, orégano e azeitonas.',
    price: 42,
    image: '/images/mussarela.svg',
    highlight: true
  },
  {
    id: 'calabresa',
    category: 'tradicional',
    name: 'Calabresa',
    description: 'Calabresa fatiada, cebola roxa, mussarela, molho especial e orégano.',
    price: 45,
    image: '/images/calabresa.svg',
    highlight: true
  },
  {
    id: 'portuguesa',
    category: 'tradicional',
    name: 'Portuguesa',
    description: 'Presunto, ovos, cebola, pimentão, ervilha, mussarela e azeitonas.',
    price: 48,
    image: '/images/portuguesa.svg'
  },
  {
    id: 'frango-catupiry',
    category: 'especial',
    name: 'Frango com Catupiry',
    description: 'Frango temperado, catupiry cremoso, milho, mussarela e orégano.',
    price: 52,
    image: '/images/frango-catupiry.svg',
    highlight: true
  },
  {
    id: 'quatro-queijos',
    category: 'especial',
    name: 'Quatro Queijos',
    description: 'Mussarela, provolone, parmesão, gorgonzola e molho artesanal.',
    price: 56,
    image: '/images/quatro-queijos.svg'
  },
  {
    id: 'pepperoni',
    category: 'especial',
    name: 'Pepperoni',
    description: 'Pepperoni, mussarela especial, molho de tomate e manjericão fresco.',
    price: 58,
    image: '/images/pepperoni.svg'
  },
  {
    id: 'vegetariana',
    category: 'especial',
    name: 'Vegetariana',
    description: 'Brócolis, tomate, milho, palmito, cebola, pimentão e mussarela.',
    price: 50,
    image: '/images/vegetariana.svg'
  },
  {
    id: 'chocolate-morango',
    category: 'doce',
    name: 'Chocolate com Morango',
    description: 'Chocolate ao leite, morangos frescos e finalização com leite condensado.',
    price: 46,
    image: '/images/chocolate-morango.svg'
  },
  {
    id: 'banana-canela',
    category: 'doce',
    name: 'Banana com Canela',
    description: 'Banana, açúcar, canela, mussarela leve e leite condensado.',
    price: 42,
    image: '/images/banana-canela.svg'
  },
  {
    id: 'coca-2l',
    category: 'bebida',
    name: 'Coca-Cola 2L',
    description: 'Refrigerante Coca-Cola 2 litros gelado.',
    price: 14,
    image: '/images/coca-2l.svg',
    noSize: true
  },
  {
    id: 'guarana-2l',
    category: 'bebida',
    name: 'Guaraná 2L',
    description: 'Refrigerante Guaraná 2 litros gelado.',
    price: 12,
    image: '/images/guarana-2l.svg',
    noSize: true
  }
];
