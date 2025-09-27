import { create } from "zustand";

type TMenuStore = {
  id: number;
  img?: string;
  subTitle: string;
  mainTitle: string;
  price: number;
  qty: number;
  total: number;
  selected: boolean;
};

type TMenuActions = {
  menuList: TMenuStore[];
  addToCart: (id: number) => void;
  incrementCart: (id: number) => void;
  decrementCart: (id: number) => void;
  setImage: (list: TMenuStore[]) => void;
};

export const menuStore = create<TMenuActions>()((set) => ({
  menuList: [
    {
      id: 1,
      img: "",
      subTitle: "Waffle",
      mainTitle: "Waffle with Berries",
      price: 6.5,
      qty: 0,
      total: 0,
      selected: false,
    },
    {
      id: 2,
      img: "",
      subTitle: "Crème Brülèe",
      mainTitle: "Vanilla Bean Crème Brülèe",
      price: 7,
      qty: 0,
      total: 0,
      selected: false,
    },
    {
      id: 3,
      img: "",
      subTitle: "Macaron",
      mainTitle: "Macaron Mix of Love",
      price: 8,
      qty: 0,
      total: 0,
      selected: false,
    },
    {
      id: 4,
      img: "",
      subTitle: "Tiramisu",
      mainTitle: "Classic Tiramisu",
      price: 5.5,
      qty: 0,
      total: 0,
      selected: false,
    },
    {
      id: 5,
      img: "",
      subTitle: "Baklava",
      mainTitle: "Pistachio Baklava",
      price: 4,
      qty: 0,
      total: 0,
      selected: false,
    },
    {
      id: 6,
      img: "",
      subTitle: "Pie",
      mainTitle: "Lemon Merigue Pie",
      price: 5,
      qty: 0,
      total: 0,
      selected: false,
    },
    {
      id: 7,
      img: "",
      subTitle: "Cake",
      mainTitle: "Red Velvet Cake",
      price: 4.5,
      qty: 0,
      total: 0,
      selected: false,
    },
    {
      id: 8,
      img: "",
      subTitle: "Brownie",
      mainTitle: "Salted Caramel Brownie",
      price: 5.5,
      qty: 0,
      total: 0,
      selected: false,
    },
    {
      id: 9,
      img: "",
      subTitle: "Panna Cotta",
      mainTitle: "Vanilla Panna Cotta",
      price: 6.5,
      qty: 0,
      total: 0,
      selected: false,
    },
  ],

  addToCart: (id: number) => {
    set((state) => ({
      menuList: state.menuList.map((v) =>
        v.id === id ? { ...v, qty: +1, total: v.price, selected: true } : v
      ),
    }));
  },
  incrementCart: (id: number) => {
    set((state) => ({
      menuList: state.menuList.map((v) =>
        v.id === id ? { ...v, qty: v.qty + 1, total: (v.qty + 1) * v.price } : v
      ),
    }));
  },
  decrementCart: (id: number) => {
    set((state) => ({
      menuList: state.menuList.map((v) => {
        if (v.qty === 1) return { ...v, selected: false, qty: 0, total: 0 };
        else
          return v.id === id
            ? {
                ...v,
                qty: Math.max(v.qty - 1, 0),
                total: (v.qty - 1) * v.price,
                selected: true,
              }
            : v;
      }),
    }));
  },
  setImage: (list) => set({ menuList: list }),
}));
