"use client";

import { useEffect, useState } from "react";
import Container from "../layout/Container";
import { Filter } from "../components/Filter/Filter";
import { DiscountBanner } from "../components/DiscountBanner/DiscountBanner";
import { ProductsGrid } from "../components/ProductCard/ProductsGrid";
import productsData from "../data/products";

export default function Store() {
  const [filters, setFilters] = useState({
    minPrice: 0,
    maxPrice: 2000,
  });

  const [debouncedFilters, setDebouncedFilters] = useState(filters);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    const timeout = setTimeout(() => {
      setDebouncedFilters(filters);
      setLoading(false);
    }, 400);

    return () => clearTimeout(timeout);
  }, [filters]);

  const filteredProducts = productsData.filter(
    (product) =>
      product.price >= debouncedFilters.minPrice &&
      product.price <= debouncedFilters.maxPrice,
  );

  return (
    <section>
      <Container className="flex px-[27px] xl:px-[120px] xl:gap-[40px]">
        <div>
          <Filter setFilters={setFilters} />
          <DiscountBanner />
        </div>

        <div className="flex flex-col gap-[20px] flex-1">
          <ProductsGrid products={filteredProducts} loading={loading} />
        </div>
      </Container>
    </section>
  );
}
