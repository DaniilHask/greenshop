import Image from "next/image";

type Product = {
  id: number;
  name: string;
  price: number;
  size: string;
  image: string;
  discount?: string;
};

export const ProductCard = ({ product }: { product: Product }) => {
  return (
    <div className="group bg-white rounded-[12px] border overflow-hidden transition-all duration-300 hover:shadow-lg">
      <div className="relative cursor-pointer xl:w-full h-[250px] bg-[#F5F5F5] overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain w-full transition-transform duration-300 group-hover:scale-105"
        />

        {product.discount && (
          <span className="absolute top-3 left-3 bg-[#46A358] text-white text-[12px] px-[8px] py-[3px] rounded">
            {product.discount}
          </span>
        )}

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 cursor-pointer group-hover:opacity-100 transition">
          <div className="flex items-center gap-[10px] bg-white px-[12px] py-[6px] rounded-[20px] shadow">
            <span>
              {" "}
              <Image
                src="/footer-icon/green-basket-icon.svg"
                width={20}
                height={20}
                alt="search desktop"
              />
            </span>
            <span>
              <Image
                src="/footer-icon/favorite-desktop.svg"
                width={20}
                height={20}
                alt="search desktop"
              />
            </span>
            <span>
              <Image
                src="/search-desktop.svg"
                width={20}
                height={20}
                alt="search desktop"
              />
            </span>
          </div>
        </div>
      </div>

      <div className="p-[12px] flex flex-col gap-[4px] mt-[25px]">
        <h3 className="text-[#3D3D3D] text-[15px] font-medium leading-tight">
          {product.name}
        </h3>

        <div className="text-[#46A358] font-bold text-[16px]">
          ${product.price.toFixed(2)}
        </div>
      </div>
    </div>
  );
};
