import Image from "next/image";

export const Logo = () => {
  return <div className="flex items-center gap-[5.68px]">
    <Image src="/logo.svg" width={34.40} height={34.30} alt="Logo"/>
    <p className="text-[#46A358] font-extrabold">GREENSHOP</p>
  </div>;
};
