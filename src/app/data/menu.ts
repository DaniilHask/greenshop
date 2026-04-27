export type MenuSection =
  | {
      id: string;
      title: string;
      type: "links";
      list: { id: string; label: string }[];
    }
  | {
      id: string;
      title: string;
      type: "icons";
      list: { id: string; icon: string; href: string }[];
    }
  | {
      id: string;
      title: string;
      type: "image";
      image: string;
    };

export const menu: MenuSection[] = [
  {
    id: "account",
    title: "My Account",
    type: "links",
    list: [
      { id: "acc-1", label: "My Account" },
      { id: "acc-2", label: "Our stores" },
      { id: "acc-3", label: "Contact us" },
      { id: "acc-4", label: "Career" },
      { id: "acc-5", label: "Specials" },
    ],
  },
  {
    id: "help",
    title: "Help & Guide",
    type: "links",
    list: [
      { id: "help-1", label: "Help Center" },
      { id: "help-2", label: "How to Buy" },
      { id: "help-3", label: "Shipping & Delivery" },
      { id: "help-4", label: "Product Policy" },
      { id: "help-5", label: "How to Return" },
    ],
  },
  {
    id: "categories",
    title: "Categories",
    type: "links",
    list: [
      { id: "cat-1", label: "House Plants" },
      { id: "cat-2", label: "Potter Plants" },
      { id: "cat-3", label: "Seeds" },
      { id: "cat-4", label: "Small Plants" },
      { id: "cat-5", label: "Accessories" },
    ],
  },

  {
    id: "social",
    title: "Social Media",
    type: "icons",
    list: [
      { id: "soc-1", icon: "/footer-icon/media/facebook-icon.svg", href: "#" },
      { id: "soc-2", icon: "/footer-icon/media/instagram-icon.svg", href: "#" },
      { id: "soc-3", icon: "/footer-icon/media/twitter-icon.svg", href: "#" },
      { id: "soc-4", icon: "/footer-icon/media/linkedin-icon.svg", href: "#" },
      { id: "soc-5", icon: "/footer-icon/media/union-icon.svg", href: "#" },
    ],
  },

  {
    id: "payments",
    title: "We accept",
    type: "image",
    image: "/footer-icon/money/pay.png",
  },
];