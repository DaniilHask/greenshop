type PropsInput = {
  type: string;
  placeholder: string;
};

export const InputUse = ({ type, placeholder }: PropsInput) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className="w-[300px] h-[40px] py-[12px] px-[14px] text-[#A5A5A5] border border-[#EAEAEA] rounded-[5px] focus:border-[#46A358] focus:outline-none"
    />
  );
};
