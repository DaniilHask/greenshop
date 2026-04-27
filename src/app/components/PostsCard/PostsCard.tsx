import Image from "next/image";

type post = {
  data: string;
  title: string;
  subtitle: string;
  image: string;
};

export const PostsCatd = ({ image, title, subtitle, data }: post) => {
  return (
    <div className="bg-[#F5F5F580] w-[268px] h-[362px]">
      <Image src={image} width={268} height={195.17} alt="Post" />
      <div className="px-[8px] py-[15px]">
        <div className="text-[#46A358] text-[14px] font-medium"> {data}</div>
        <h2 className="text-[#3D3D3D] font-bold w-[189px]">{title}</h2>
        <div className="text-[#727272] w-[242px] text-[14px]">{subtitle}</div>
        <div className="text-[#3D3D3D] font-medium flex items-center gap-[3px] pt-[4px]">
          Read more
          <Image
            src={"/arrow-right-desktop.svg"}
            width={16}
            height={16}
            alt="Arrow right"
          />
        </div>
      </div>
    </div>
  );
};
