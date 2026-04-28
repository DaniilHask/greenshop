"use client";

import { useEffect, useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  size: string;
  image: string;
  discount?: string;
};

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<Product[]>([]);

  useEffect(() => {
    const data = localStorage.getItem("favorites");
    if (data) {
      setFavorites(JSON.parse(data));
    }
  }, []);

  const toggleFavorite = (product: Product) => {
    setFavorites((prev) => {
      const exists = prev.some((p) => p.id === product.id);

      const updated = exists
        ? prev.filter((p) => p.id !== product.id)
        : [...prev, product];

      localStorage.setItem("favorites", JSON.stringify(updated));

      return updated;
    });
  };

  return { favorites, toggleFavorite };
};