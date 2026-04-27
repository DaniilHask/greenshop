import { Button } from "../Button/Button";
import Image from "next/image";

type Offers = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
};

export const OffersCard = ({ title, subtitle, children }: Offers) => {
  return (
    <div className="relative w-full bg-[#FBFBFB] border py-5 px-6 flex items-center justify-start xl:justify-end overflow-hidden">
      <div
        className="
          absolute 
          inset-0 
          z-0 
          opacity-20 
          flex items-center justify-center

          xl:opacity-100 
          xl:static 
          xl:w-auto 
          xl:h-auto 
          xl:flex-none
        "
      >
        {children}
      </div>

      <div
        className="
          relative z-10 
          flex flex-col 
          items-start text-left
          xl:items-end xl:text-right
          max-w-[300px] 
          gap-[6px]
        "
      >
        <h2 className="text-[25px] text-[#3d3d3d] uppercase font-extrabold">
          {title}
        </h2>

        <p className="text-[#727272]">{subtitle}</p>

        <Button
          variant="green"
          className="px-[25px] py-[7px] flex items-center gap-1 font-semibold mt-2 rounded-[5px]"
        >
          Find More
          <Image
            src="/white-arrow-right-icon.svg"
            width={18}
            height={18}
            alt="White arrow"
          />
        </Button>
      </div>

      <Image
        src="/green-line.png"
        width={50}
        height={100}
        alt="Green line"
        className="absolute bottom-0 left-0 z-0"
      />
    </div>
  );
};
