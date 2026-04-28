type ButtonProps = {
  children: React.ReactNode;
  className?: string;
  variant: "link" | "green" | "gradient" | "invise";
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
};

const style = {
  link: "font-[CeraPro] uppercase text-[#46A358]",
  gradient: "bg-gradient-to-b from-[#46A35873] to-[#46A358CC] uppercase",
  green: "bg-[#46A358] text-[#FFFFFF] font-bold",
  invise: "text-[#727272] border border-[#EAEAEA] rounded-[5px] font-bold w-[300px] h-[40px] text-[13px] items-center flex justify-center gap-[4px]"
};

export const Button = ({
  className = "",
  children,
  variant,
  onClick,
}: ButtonProps) => {
  return (
    <button
      className={`cursor-pointer ${className} ${style[variant]}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};