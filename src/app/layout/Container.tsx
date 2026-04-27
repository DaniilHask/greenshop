type ContainerProsp = {
  children: React.ReactNode;
  className?: string;
};

export default function Container({
  children,
  className = "",
}: ContainerProsp) {
  return <div className={`mx-auto w-full ${className}`}>{children}</div>;
}
