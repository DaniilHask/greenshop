import { Button } from "../Button/Button";
import Image from "next/image";

const FooterBackground = () => (
  <svg
    className="absolute top-0 left-0 w-full h-full z-0 drop-shadow-[0_-8px_12px_rgba(0,0,0,0.04)]"
    preserveAspectRatio="none"
    viewBox="0 0 400 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0 30C0 13.4315 13.4315 0 30 0H100C130 0 145 10 160 25C175 40 185 42 200 42C215 42 225 40 240 25C255 10 270 0 300 0H370C386.569 0 400 13.4315 400 30V80H0V30Z"
      fill="white"
    />
  </svg>
);

export const FooterMobile = () => {
  return (
    <footer className="fixed bottom-0 left-0 w-full z-[999]">
      <div className="xl:hidden relative h-[94.95px] max-w-md mx-auto">

        {/* BACKGROUND */}
        <FooterBackground />

        {/* CONTENT */}
        <div className="relative z-10 flex justify-around items-center h-full pt-2">
          <div className="cursor-pointer">
            <Image
              src="/footer-icon/home-green.svg"
              width={15.83}
              height={16.66}
              alt="Home"
            />
          </div>

          <div className="cursor-pointer opacity-30">
            <Image
              src="/footer-icon/favorite-icon.svg"
              width={20}
              height={17.79}
              alt="Favorite"
            />
          </div>

          <div className="w-16" />

          <div className="cursor-pointer opacity-30">
            <Image
              src="/footer-icon/basket-icon.svg"
              width={17.5}
              height={16.66}
              alt="Basket"
            />
          </div>

          <div className="cursor-pointer opacity-30">
            <Image
              src="/footer-icon/user-icon.svg"
              width={20}
              height={20}
              alt="Users"
            />
          </div>
        </div>

        {/* CENTER BUTTON */}
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 z-20">
          <Button
            variant="gradient"
            className="w-[64px] h-[64px] rounded-full flex items-center justify-center shadow-md"
          >
            <Image
              src="/scanner-icon.svg"
              width={26}
              height={24}
              alt="Scanner"
            />
          </Button>
        </div>

      </div>
    </footer>
  );
};