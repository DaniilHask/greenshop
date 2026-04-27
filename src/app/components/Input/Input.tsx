import { Button } from "../Button/Button";

export const Input = () => {
  return (
    <div className="relative w-[354px] shadow-md">
      <input
        type="email"
        placeholder="enter your email address..."
        className="w-full h-[40px] text-[#ACACAC] bg-[#FFFFFF] rounded-md pr-[110px] pl-3"
      />

      <Button
        variant="green"
        className="absolute font-bold right-0 top-0 h-full px-[25px] rounded-r-md"
      >
        Join
      </Button>
    </div>
  );
};
