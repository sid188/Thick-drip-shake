export type MenuItem = {
  name: string;
  price: number;
  image?: string;
};

export type MenuCategory = {
  category: string;
  items: MenuItem[];
};

const LOGO = "/logo/thickdriplogopng.png";

const rawMenu: MenuCategory[] = [
  {
    category: "Thick Shake",
    items: [
      { name: "Rose", price: 70 },
      { name: "Paan Masti", price: 70 },
      { name: "Bubble Gum", price: 80 },
      { name: "Chocolate", price: 80 },
      { name: "Thick Coffee", price: 80 },
      { name: "Gulkand", price: 90 },
      { name: "Pineapple", price: 90 },
      { name: "Strawberry", price: 90 },
      { name: "Choco Chips", price: 90 },
      { name: "Snicker's", price: 90 },
      { name: "Black Current", price: 90 },
      { name: "Butter Scotch", price: 90 },
      { name: "Alphonso Mango", price: 100 },
      { name: "Oreo", price: 100 },
      { name: "KitKat", price: 100 },
      { name: "Munch Krunch", price: 100 },
      { name: "Blueberry", price: 110 },
    ],
  },

  {
    category: "Dry Fruits Shake",
    items: [
      { name: "Kaju Rose", price: 110 },
      { name: "Kaju Gulkand", price: 120 },
      { name: "Kesar Badam", price: 120 },
      { name: "Anjeer", price: 130 },
      { name: "Royal Dry Fruit", price: 140 },
    ],
  },

  {
    category: "Cold Coffee",
    items: [
      { name: "Classic Cold Coffee", price: 80 },
      { name: "Mocha Chocolate CC", price: 90 },
      { name: "Roasted Hazelnut CC", price: 100 },
      { name: "Irish Cold Coffee", price: 120 },
      { name: "Tiramisu Cold Coffee", price: 120 },
      { name: "Caramel Cold Coffee", price: 120 },
      { name: "Popcorn Cold Coffee", price: 130 },
      { name: "Nutella Cold Coffee", price: 130 },
      { name: "Caramel Popcorn CC", price: 140 },
    ],
  },

  {
    category: "Brownie Shake",
    items: [
      { name: "Brownie Overloaded", price: 120 },
      { name: "Mocha Brownie", price: 140 },
      { name: "Munch Crunch Brownie", price: 150 },
      { name: "Rock's/Crown Brownie", price: 150 },
      { name: "Caramel Brownie", price: 180 },
      { name: "Kit-Kat Brownie", price: 160 },
      { name: "Nutties Brownie", price: 160 },
      { name: "Nutella Brownie", price: 180 },
      { name: "Ferrero Rochers Brownie", price: 230 },
      { name: "Kit Kat Nutella Brownie", price: 250 },
      { name: "Nutella Ferrero Rochers Brownie", price: 270 },
    ],
  },

  {
    category: "Ferrero Rocher",
    items: [
      { name: "Ferrero Rocher", price: 180 },
      { name: "Ferrero Munch Krunch", price: 200 },
      { name: "Ferrero Caramel", price: 210 },
      { name: "Ferrero Nutella", price: 220 },
      { name: "Ferrero Nutties", price: 220 },
      { name: "Ferrero Nutties Special", price: 250 },
      { name: "Ferrero Maxx", price: 270 },
    ],
  },

  {
    category: "Thickdrip Special",
    items: [
      { name: "Choco-Bar", price: 120 },
      { name: "Gulabjamun", price: 130 },
      { name: "Motichoor", price: 150 },
      { name: "Choco Lava Shake", price: 150 },
      { name: "Lotus Biscoff", price: 180 },
      { name: "Rasmalai", price: 180 },
      { name: "Kaju Katli", price: 180 },
      { name: "Nut-Kat Shake", price: 280 },
    ],
  },

  {
    category: "Nutella Shake",
    items: [
      { name: "Nutella Hazelnut", price: 150 },
      { name: "Nutella KitKat", price: 160 },
      { name: "Nutella Munch Krunch", price: 160 },
      { name: "Nutella Nutties", price: 190 },
      { name: "Overdoze", price: 220 },
    ],
  },

  {
    category: "Cadbury Shake",
    items: [
      { name: "Cadbury Crispello", price: 120 },
      { name: "Fruit & Nut", price: 150 },
      { name: "Almond Roast", price: 160 },
      { name: "Silk Hazelnut", price: 180 },
      { name: "Amul Dark Chocolate", price: 200 },
      { name: "Bournville Brownie", price: 200 },
      { name: "Bournville Ferrero", price: 250 },
    ],
  },

  {
    category: "Hot Drinks",
    items: [
      { name: "Hot Chocolate", price: 90 },
      { name: "Hot Chocolate Coffee", price: 100 },
      { name: "Hot Roasted Hazelnut", price: 110 },
      { name: "Hot Marshmello", price: 120 },
      { name: "Hot Chocolate Nutella", price: 130 },
      { name: "Hot Chocolate Brownie", price: 130 },
      { name: "Hot Salted Caramel", price: 130 },
      { name: "Hot Chocolate Popcorn", price: 130 },
      { name: "Hot Caramel Popcorn", price: 140 },
      { name: "Hot Chocolate Ferrero", price: 160 },
    ],
  },

  {
    category: "Hot Sizzling Dessert",
    items: [
      { name: "Mud Brownie", price: 100 },
      { name: "Brownie Choco Chips", price: 120 },
      { name: "Belgium Brownie", price: 120 },
      { name: "Mud Brownie Hazelnut", price: 130 },
      { name: "Mud Walnut Brownie", price: 130 },
      { name: "Belgium Brownie Nutella", price: 150 },
      { name: "Sizzler Brownie", price: 180 },
    ],
  },

  {
  category: "Kunafa Menu",
  items: [
    {
      name: "Classic Kunafa",
      price: 250,
      image: "/products/classic-kunafa.png",
    },
    {
      name: "Cheese Kunafa",
      price: 280,
      image: "/products/cheese-kunafa.png",
    },
    {
      name: "Nutella Kunafa",
      price: 320,
      image: "/products/nutella-kunafa.png",
    },
    {
      name: "Lotus Biscoff Kunafa",
      price: 350,
      image: "/products/lotus-biscoff-kunafa.png",
    },
    {
      name: "Half & Half Kunafa",
      price: 370,
      image: "/products/half-half-kunafa.png",
    },
    {
      name: "Ferrero Rocher Nutella Kunafa",
      price: 400,
      image: "/products/ferrero-kunafa.png",
    },
  ],
},
{
  category: "Add-ons",
  items: [
    { name: "Choco Chips", price: 20 },
    { name: "Kaju", price: 20 },
    { name: "Badam", price: 20 },
    { name: "Ice Cream", price: 20 },
  ],
},

{
  category: "Parcel Charges",
  items: [
    { name: "Parcel Charges", price: 5 },
  ],
},
];
export const menu: MenuCategory[] = rawMenu.map((category) => ({
  ...category,
  items: category.items.map((item) => ({
    ...item,
    image: item.image || LOGO,
  })),
}));