type SearchProps = {
  type: string;
  value?: string;
  className?: string;
  placeholder: string;
  onChange: (value: string) => void;
};

export const Search = ({
  type,
  value,
  placeholder,
  className = "",
  onChange,
}: SearchProps) => {
  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      className={className}
      onChange={(e) => onChange(e.target.value)}
    />
  );
};
