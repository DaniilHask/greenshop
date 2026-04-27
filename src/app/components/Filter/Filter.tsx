"use client";

import { useState } from "react";
import category from "../../data/categories";
import { Button } from "../Button/Button";

type Props = {
  setFilters: (filters: { minPrice: number; maxPrice: number }) => void;
};

export const Filter = ({ setFilters }: Props) => {
  const MIN = 0;
  const MAX = 2000;

  const [localMin, setLocalMin] = useState(37);
  const [localMax, setLocalMax] = useState(2000);

  const formatPrice = (value: number) => `$${value}`;

  const minPercent = ((localMin - MIN) / (MAX - MIN)) * 100;
  const maxPercent = ((localMax - MIN) / (MAX - MIN)) * 100;

  return (
    <aside className="hidden xl:block w-[310px] p-[18px] bg-[#F5F5F580] mt-[46px]">
      <nav className="flex flex-col gap-[24px]">
        {category.map((group, index) => (
          <div key={group.title} className="flex flex-col gap-[12px]">
            <h2 className="font-bold text-[#3D3D3D]">{group.title}</h2>

            <ul className="flex flex-col gap-[8px] pl-2.5">
              {group.items.map((item) => (
                <li
                  key={item.id}
                  className="flex justify-between text-[#727272] text-[14px]"
                >
                  <span>{item.name}</span>
                  <span>{item.amount}</span>
                </li>
              ))}
            </ul>

            {index === 0 && (
              <div className="flex flex-col gap-[12px] pt-[8px]">
                <h2 className="font-bold text-[#3D3D3D]">Price range</h2>

                <div className="relative w-full h-[20px] flex items-center">
                  <div className="absolute w-full h-[4px] bg-[#46A35833] rounded-full" />

                  <div
                    className="absolute h-[4px] bg-[#46A358] rounded-full"
                    style={{
                      left: `${minPercent}%`,
                      right: `${100 - maxPercent}%`,
                    }}
                  />

                  <input
                    type="range"
                    min={MIN}
                    max={MAX}
                    value={localMin}
                    onChange={(e) => {
                      const value = Number(e.target.value);
                      setLocalMin(Math.min(value, localMax - 1)); 
                    }}
                    className="absolute w-full appearance-none bg-transparent z-30 pointer-events-none
                    [&::-webkit-slider-thumb]:pointer-events-auto
                    [&::-webkit-slider-thumb]:appearance-none
                    [&::-webkit-slider-thumb]:w-[15px]
                    [&::-webkit-slider-thumb]:h-[15px]
                    [&::-webkit-slider-thumb]:bg-[#46A358]
                    [&::-webkit-slider-thumb]:rounded-full
                    [&::-webkit-slider-thumb]:border-2
                    [&::-webkit-slider-thumb]:border-white
                    [&::-webkit-slider-thumb]:cursor-pointer"
                  />

                  <input
                    type="range"
                    min={MIN}
                    max={MAX}
                    value={localMax}
                    onChange={(e) => {
                      const value = Number(e.target.value);
                      setLocalMax(Math.max(value, localMin + 1));
                    }}
                    className="absolute w-full appearance-none bg-transparent z-20 pointer-events-none
                    [&::-webkit-slider-thumb]:pointer-events-auto
                    [&::-webkit-slider-thumb]:appearance-none
                    [&::-webkit-slider-thumb]:w-[15px]
                    [&::-webkit-slider-thumb]:h-[15px]
                    [&::-webkit-slider-thumb]:bg-[#46A358]
                    [&::-webkit-slider-thumb]:rounded-full
                    [&::-webkit-slider-thumb]:border-2
                    [&::-webkit-slider-thumb]:border-white
                    [&::-webkit-slider-thumb]:cursor-pointer"
                  />
                </div>

                <div className="text-[#727272] mt-2">
                  Price:{" "}
                  <span className="font-bold text-[#46A358]">
                    {formatPrice(localMin)} - {formatPrice(localMax)}
                  </span>
                </div>

                <Button
                  variant="green"
                  className="px-[25px] py-[5px] rounded-[6px] text-white font-bold mt-[16px] w-fit"
                  onClick={() =>
                    setFilters({
                      minPrice: localMin,
                      maxPrice: localMax,
                    })
                  }
                >
                  Filter
                </Button>
              </div>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
};