"use client";

import { useState } from "react";
import { ProductCard } from "./ProductCard";
import { Pagination } from "../Pagination/Pagination";

type Props = {
  products: any[];
  loading?: boolean;
};

type SortProps = {
  id: number;
  name: string;
};

const sort: SortProps[] = [
  { id: 1, name: "All Plants" },
  { id: 2, name: "New Arrivals" },
  { id: 3, name: "Sale" },
];

export const ProductsGrid = ({ products, loading }: Props) => {
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 9;

  const lastItemIndex = currentPage * itemsPerPage;
  const firstItemIndex = lastItemIndex - itemsPerPage;

  const currentProducts = products.slice(firstItemIndex, lastItemIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[300px]">
        <div className="w-10 h-10 border-4 border-gray-300 border-t-green-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="w-full pt-[40px]">
      <div className="flex justify-between items-center pb-[24px]">
        {/* LEFT - SORT TABS */}
        <nav>
          <ul className="flex gap-[30px]">
            {sort.map((item) => (
              <li
                key={item.id}
                className="text-[#3D3D3D] text-[14px] cursor-pointer"
              >
                {item.name}
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden xl:block text-[#3D3D3D] text-[14px] flex items-center gap-2">
          <span>Sort by:</span>

          <select className="outline-none bg-transparent">
            <option>Default sorting</option>
            <option>Price low to high</option>
            <option>Price high to low</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 xl:grid-cols-3 gap-[30px]">
        {currentProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="flex justify-center xl:justify-end xl:mt-10">
        <Pagination
          totalItems={products.length}
          itemsPerPage={itemsPerPage}
          currentPage={currentPage}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
};
