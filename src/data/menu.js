// Single source of truth for prices, sizes and minimum order quantities.
// Taken from the Estelle's Delight menu posters. Edit here and every section updates.

export const WHATSAPP = '61426921991'
export const EMAIL = 'estellesdelight@gmail.com'

export const CHINCHIN_SIZES = [
  { key: '100g',  label: '100g pack',   price: 10,  min: 5, note: 'Minimum 5 packs per flavour' },
  { key: '800g',  label: '800g',        price: 60,  min: 1 },
  { key: '2L',    label: '2L jar',      price: 70,  min: 1 },
  { key: '3.5L',  label: '3.5L bucket', price: 135, min: 1 },
  { key: '5.1L',  label: '5.1L bucket', price: 185, min: 1 },
]

// Availability switches. Add a flavour name here to grey it out, or put `soldOut: true` on any item below.
export const SOLD_OUT_FLAVOURS = []

export const CHINCHIN_CATEGORIES = [
  { key: 'nuts',   name: 'Nuts & Seeds',   items: ['Trail Mix', 'Peanut', 'Pecans', 'Sesame', 'Almond', 'Hazelnut', 'Pistachios', 'Macadamia'] },
  { key: 'fruity', name: 'Fruity',         items: ['Prunes', 'Apricot', 'Orange', 'Coconut', 'Sultanas', 'Cranberry', 'Strawberry', 'Lemon Zest', 'Fruit Mix'] },
  { key: 'creamy', name: 'Creamy',         items: ['Vanilla', 'Baileys', 'Chocolate', 'Buttermilk', 'Shortbread', 'Malted Milk', 'Butterscotch', 'Salted Caramel'] },
  { key: 'relish', name: 'Relish Spices',  items: ['Ginger', 'Nutmeg', 'Cinnamon', 'Suya Spice', 'Chilli Pepper', 'Black Pepper'] },
]

// Minimums that count across several items ("6 cans, any mix"). Items opt in with moqKey.
export const MOQ_RULES = {
  cans:  { total: 6,  noun: 'cans',  where: 'Mocktails & Zobo' },
  event: { total: 50, noun: 'event menu items', where: 'Events' },
}

// Each group: items share a minimum order quantity (min) and a quantity step after the minimum.
// display: 'cards' (photo card with rows, default) or 'table' (rows with a photo each, used for drinks, platters, packs).
// Item `img` / group `photo` are keys that Shop.jsx maps to the real image files.
export const CATALOGUE = [
  {
    key: 'smallchops', title: 'Small Chops & Grills', icon: 'box',
    blurb: 'Pack your own box. Pickup is free, delivery fee applies.',
    groups: [
      { title: 'Small chops', photo: 'bites', items: [
        { id: 'sc-puffpuff',   name: 'Puff-puff',                  price: 1,  min: 30, step: 10 },
        { id: 'sc-springroll', name: 'Spring rolls',               price: 3,  min: 10, step: 5 },
        { id: 'sc-samosa',     name: 'Samosa',                     price: 3,  min: 10, step: 5 },
        { id: 'sc-meatpie',    name: 'Medium meat pies',           price: 5,  min: 12, step: 6 },
        { id: 'sc-gizzard',    name: '2 gizzards on a skewer',     price: 5,  min: 12, step: 6 },
      ]},
      { title: 'Grills', photo: 'grills', items: [
        { id: 'sc-drumstick',  name: 'Grilled pepper drumstick',   price: 5,  min: 10, step: 5 },
        { id: 'sc-wings',      name: 'Grilled pepper wings',       price: 5,  min: 10, step: 5 },
        { id: 'sc-turkey',     name: 'Grilled pepper turkey',      price: 10, min: 6,  step: 2 },
      ]},
    ],
  },
  {
    key: 'pies', title: 'Meat Pies', icon: 'pie',
    blurb: 'Flaky, juicy and baked fresh. Beef, fish or chicken.',
    groups: [
      { title: 'Mini pies (minimum 15)', photo: 'p1', items: [
        { id: 'pie-mini-beef',    name: 'Mini beef pie',     price: 4, min: 15, step: 5 },
        { id: 'pie-mini-fish',    name: 'Mini fish pie',     price: 5, min: 15, step: 5 },
        { id: 'pie-mini-chicken', name: 'Mini chicken pie',  price: 6, min: 15, step: 5 },
      ]},
      { title: 'Medium pies (minimum 12)', photo: 'p2', items: [
        { id: 'pie-med-beef',    name: 'Medium beef pie',    price: 5, min: 12, step: 6 },
        { id: 'pie-med-fish',    name: 'Medium fish pie',    price: 6, min: 12, step: 6 },
        { id: 'pie-med-chicken', name: 'Medium chicken pie', price: 7, min: 12, step: 6 },
      ]},
      { title: 'Large pies (minimum 12)', photo: 'p3', items: [
        { id: 'pie-lg-beef',    name: 'Large beef pie',      price: 8,  min: 12, step: 6 },
        { id: 'pie-lg-fish',    name: 'Large fish pie',      price: 9,  min: 12, step: 6 },
        { id: 'pie-lg-chicken', name: 'Large chicken pie',   price: 10, min: 12, step: 6 },
      ]},
    ],
  },
  {
    key: 'puffpuff', title: 'Puff-Puff', icon: 'ball',
    blurb: 'Fluffy, golden and fried to order. Minimum 30 pieces.',
    groups: [
      { title: 'Classic, $1 each', photo: 'classic', items: [
        { id: 'pp-nutmeg',   name: 'Nutmeg (original)', price: 1, min: 30, step: 10 },
        { id: 'pp-chilly',   name: 'Chilly',            price: 1, min: 30, step: 10 },
        { id: 'pp-coconut',  name: 'Coconut',           price: 1, min: 30, step: 10 },
        { id: 'pp-cinnamon', name: 'Cinnamon',          price: 1, min: 30, step: 10 },
      ]},
      { title: 'Sweet, $1.50 each', photo: 'sweet', items: [
        { id: 'pp-choc',     name: 'Chocolate',      price: 1.5, min: 30, step: 10 },
        { id: 'pp-chocchip', name: 'Chocolate chip', price: 1.5, min: 30, step: 10 },
      ]},
      // Built on the site: the customer picks a glaze or dusting and a topping for each variety (see DESSERT below).
      { title: 'Puff-puff dessert boxes', builder: 'dessert', note: 'Pick your box, then choose a glaze or dusting and a topping for each variety.', items: [
        { id: 'pp-box30', name: 'Box of 30', price: 50,  min: 1, step: 1 },
        { id: 'pp-box60', name: 'Box of 60', price: 100, min: 1, step: 1 },
      ]},
    ],
  },
  {
    key: 'drinks', title: 'Mocktails & Zobo', icon: 'cup',
    blurb: 'REFRESH by Estelle’s Delight. Alcohol-free, made fresh. Minimum order 6 cans, any combination.',
    moq: 'cans',
    groups: [
      { title: 'REFRESH cans', display: 'table', items: [
        { id: 'dr-tropical', name: 'Tropical Glow, 350ml',   price: 12, min: 1, step: 1, moqKey: 'cans', img: 'tropical', desc: 'Mango, passionfruit and lemonade. A tropical burst with a refreshing fizz.' },
        { id: 'dr-apricot',  name: 'Apricot Blush, 350ml',   price: 12, min: 1, step: 1, moqKey: 'cans', img: 'apricot',  desc: 'Apricot nectar and ripe strawberry lemonade. Fruity and refreshing.' },
        { id: 'dr-peach',    name: 'Peach Whisper, 350ml',   price: 12, min: 1, step: 1, moqKey: 'cans', img: 'peach',    desc: 'White peach, lemon and lime. Smooth, delicate and bright.' },
        { id: 'dr-jade',     name: 'Jade Rush, 350ml',       price: 12, min: 1, step: 1, moqKey: 'cans', img: 'jade',     desc: 'Pineapple and mango with a cool hint of green mint.' },
        { id: 'dr-violet',   name: 'Violet Bloom, 350ml',    price: 12, min: 1, step: 1, moqKey: 'cans', img: 'violet',   desc: 'Butterfly pea tea, coconut, pineapple and lemon with a light sparkle.' },
        { id: 'dr-zobo',     name: 'Tropical Citrus Zobo, 500ml', price: 10, min: 1, step: 1, moqKey: 'cans', img: 'zobo', desc: 'Hibiscus, citrus and tropical fruits. Vibrant and refreshing.' },
      ]},
      { title: 'For parties', display: 'table', items: [
        { id: 'dr-pouch5l', name: '5L Mocktail Pouch', price: 150, min: 1, step: 1, img: 'pouch', desc: 'Same great REFRESH flavours. Ideal for dispensers, parties, corporate events and special occasions.' },
      ]},
    ],
  },
  {
    key: 'platters', title: 'Platters', icon: 'box',
    blurb: 'Generous platters for gatherings. Pickup is free, delivery fee applies.',
    groups: [
      { title: 'Party platters', display: 'table', items: [
        { id: 'pl-delight',        name: 'Delight Platter',              price: 200, min: 1, step: 1, img: 'delight', desc: 'Puff-puff 30, spring rolls 12, samosa 12, mini meat pies 12, grilled pepper drumsticks 10' },
        { id: 'pl-delight-turkey', name: 'Delight Platter, with turkey', price: 250, min: 1, step: 1, img: 'delight', desc: 'The Delight Platter with 5 grilled pepper turkey instead of the drumsticks' },
        { id: 'pl-mega',           name: 'Mega Munch Platter',           price: 250, min: 1, step: 1, img: 'mega',    desc: 'Puff-puff 30, spring rolls 20, samosa 20, medium meat pies 10, grilled pepper drumsticks 10' },
        { id: 'pl-mega-turkey',    name: 'Mega Munch Platter, with turkey', price: 300, min: 1, step: 1, img: 'mega', desc: 'The Mega Munch Platter with 5 grilled pepper turkey instead of the drumsticks' },
      ]},
    ],
  },
  {
    key: 'events', title: 'Events', icon: 'gift',
    blurb: 'Event menu and boxed packs for parties. Pickup is free, delivery fee applies.',
    moq: 'event',
    groups: [
      { title: 'Event menu (minimum 50, any mix)', display: 'table', items: [
        { id: 'ev-nibbles',  name: 'Nibbles',  price: 15, min: 5, step: 5, moqKey: 'event', img: 'nibbles',  desc: '1 spring roll, 1 samosa, 2 gizzards, 3 puff-puff' },
        { id: 'ev-munchies', name: 'Munchies', price: 25, min: 5, step: 5, moqKey: 'event', img: 'munchies', desc: '2 spring rolls, 2 samosas, 2 gizzards, 1 wing, 3 puff-puff' },
      ]},
      { title: 'Small chops packs', display: 'table', note: 'Add your name, an event message, or your logo or design to the pack label at no extra cost. Tell us in the order notes.', items: [
        { id: 'pk-1', name: 'Pack 1', price: 9,  min: 20, step: 5, unit: 'per pack', img: 'pack1', desc: '½ wing, spring roll, 2 puff-puff' },
        { id: 'pk-2', name: 'Pack 2', price: 9,  min: 20, step: 5, unit: 'per pack', img: 'pack2', desc: '½ wing, samosa, 2 puff-puff' },
        { id: 'pk-3', name: 'Pack 3', price: 13, min: 20, step: 5, unit: 'per pack', img: 'pack3', desc: '1 drumstick, medium pie, 2 puff-puff' },
        { id: 'pk-4', name: 'Pack 4', price: 15, min: 10, step: 5, unit: 'per pack', img: 'pack4', desc: '1 drumstick, samosa, spring roll, 3 puff-puff' },
        { id: 'pk-5', name: 'Pack 5', price: 19, min: 10, step: 5, unit: 'per pack', img: 'pack5', desc: '1 drumstick, medium pie, samosa, spring roll, 2 puff-puff' },
      ]},
      { title: 'Pack add-ons', display: 'table', note: 'Add-ons are charged per pack. Match the quantity to the number of packs you order.', photo: 'addons', items: [
        { id: 'ao-puffpuff',  name: 'Extra puff-puff',   price: 1, min: 10, step: 5, unit: 'per pack' },
        { id: 'ao-samosa',    name: 'Extra samosa',      price: 3, min: 10, step: 5, unit: 'per pack' },
        { id: 'ao-springroll',name: 'Extra spring roll', price: 3, min: 10, step: 5, unit: 'per pack' },
        { id: 'ao-wing',      name: 'Extra ½ wing',      price: 3, min: 10, step: 5, unit: 'per pack' },
        { id: 'ao-drumstick', name: 'Extra drumstick',   price: 5, min: 10, step: 5, unit: 'per pack' },
        { id: 'ao-pie',       name: 'Extra medium pie',  price: 5, min: 10, step: 5, unit: 'per pack' },
        { id: 'ao-ribbon',    name: 'Ribbon',            price: 1, min: 10, step: 5, unit: 'per pack', desc: 'A premium, gift-ready look' },
      ]},
    ],
  },
]

// Options for the puff-puff dessert box builder.
export const DESSERT = {
  boxes: [
    { id: 'pp-box30', name: 'Box of 30', price: 50,  modes: [{ varieties: 3, each: 10 }, { varieties: 2, each: 15 }] },
    { id: 'pp-box60', name: 'Box of 60', price: 100, modes: [{ varieties: 3, each: 20 }] },
  ],
  bases: [
    { label: 'Glazes',   items: ['Pistachio glaze', 'White chocolate glaze', 'Milk chocolate glaze', 'Lotus Biscoff glaze'] },
    { label: 'Dustings', items: ['Cinnamon sugar dusting', 'Milk coating'] },
  ],
  toppings: ['Oreos', 'Biscoff', 'Pistachios', 'Strawberry', 'Chocolate pieces'],
}

export const OCCASIONS = [
  { key: 'wedding',    label: 'Wedding',      icon: 'rings' },
  { key: 'birthday',   label: 'Birthday',     icon: 'cake' },
  { key: 'corporate',  label: 'Corporate',    icon: 'building' },
  { key: 'babyshower', label: 'Baby Shower',  icon: 'baby' },
  { key: 'engagement', label: 'Engagement',   icon: 'gem' },
  { key: 'justbecause', label: 'Just Because', icon: 'sparkle' },
]

export const money = (n) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`
