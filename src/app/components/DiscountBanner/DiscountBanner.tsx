import Image from "next/image";

export const DiscountBanner = () => {
  return (
    <div className="hidden xl:block w-[310px] h-[470px] bg-gradient-to-b from-[#46A3581A] via-[#46A3581A_33%] to-white">
      <div className="flex justify-center items-center text-center flex-col">
        <Image
          src="/banners/SuperSale.png"
          width={266}
          height={65}
          alt="Super Sale"
        />
        
        <h2 className="text-[23px] text-[#3D3D3D] font-bold mt-2">UP TO 75% OFF</h2>

        <div className="mt-auto">
             <Image
              src="/plants/banner-plant.png"
              width={370}
              height={370}
              alt="Banner Plant"
              className="object-contain"
            />
        </div>
      </div>
    </div>
  );
};