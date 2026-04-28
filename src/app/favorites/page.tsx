"use client";

import { useEffect, useState } from "react";
import Container from "../layout/Container";
import Image from "next/image";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Product[]>([]);

  useEffect(() => {
    const data = localStorage.getItem("favorites");
    if (data) setFavorites(JSON.parse(data));
  }, []);

  const removeFromFavorites = (id: number) => {
    const updated = favorites.filter((item) => item.id !== id);

    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <section className="p-10">
      <Container className="xl:px-[120px]">
        <h1 className="text-2xl text-center font-bold mb-6">Favorites</h1>

        {favorites.length === 0 ? (
          <p className="text-center text-[#3D3D3D]">No favorites yet</p>
        ) : (
          <div className="grid grid-cols-4 gap-6">
            {favorites.map((item) => (
              <div key={item.id} className="border p-4 rounded relative">
                <div className="flex gap-1 justify-end">
                  <div
                    onClick={() => removeFromFavorites(item.id)}
                    className="flex justify-end gap-1 cursor-pointer"
                  >
                    <Image
                      src="/delete-item-icon.svg"
                      width={24}
                      height={24}
                      alt="Delete icon"
                    />{" "}
                  </div>
                  <div className="cursor-pointer">
                    <Image
                      src="/basket-desktop.svg"
                      width={24}
                      height={24}
                      alt="Delete icon"
                    />
                  </div>
                </div>
                <img
                  src={item.image}
                  className="w-full h-[150px] object-contain"
                />

                <h3 className="text-[#3D3D3D] text-[15px] font-medium">
                  {item.name}
                </h3>

                <p className="text-[#46A358] font-bold text-[16px]">
                  ${item.price}
                </p>
              </div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
