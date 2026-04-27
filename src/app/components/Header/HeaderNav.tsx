"use client";

import { usePathname } from "next/navigation";

type ListProps = {
  id: number;
  title: string;
  href: string;
};

const list: ListProps[] = [
  { id: 1, href: "/", title: "Home" },
  { id: 2, href: "/shop", title: "Shop" },
  { id: 3, href: "/plant-care", title: "Plant Care" },
  { id: 4, href: "/blogs", title: "Blogs" },
];

export const HeaderNav = () => {
  const pathname = usePathname();

  return (
    <nav className="h-full">
      <ul className="flex gap-[50px] h-full items-end">
        {list.map((item) => {
          const isActive = pathname === item.href;

          return (
            <li key={item.id} className="relative h-full flex items-end">
              <a
                href={item.href}
                className={`pb-[18px] text-[#3D3D3D] transition ${
                  isActive ? "font-bold" : "font-normal"
                }`}
              >
                {item.title}
              </a>

              {isActive && (
                <span className="absolute bottom-[-6px] left-0 w-full h-[2px] bg-green-600" />
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
};