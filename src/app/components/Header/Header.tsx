"use client";

import { useState } from "react";
import Container from "../../layout/Container";
import { Search } from "../Search/Search";
import { Button } from "../Button/Button";
import Image from "next/image";
import { Logo } from "./Logo/Logo";
import { HeaderNav } from "./HeaderNav";
import { ModalLogin } from "../Modal/ModalLogin";
import Link from "next/link";
export const Header = () => {
  const [search, setSerach] = useState("");
  const [modal, setModal] = useState(false);

  return (
    <header>
      <Container className="relative px-[24px] py-[7px] xl:px-[120px]">
        <div className="hidden absolute bottom-0 left-[24px] right-[24px] xl:left-[120px] xl:right-[120px] h-[1px] bg-[#46A35880]" />{" "}
        <div className="flex justify-between gap-[8px] items-center">
          <div className="hidden xl:flex items-center justify-between w-full h-[60px]">
            <Logo />
            <HeaderNav />
            <div className="flex gap-[30px] items-center">
              <Image
                src="/search-desktop.svg"
                width={20}
                height={20}
                alt="Search"
              />
              <Image
                src="/basket-desktop.svg"
                width={24}
                height={24}
                alt="Basket"
              />

              <Link href="/favorites">
                <Image
                  src={"/footer-icon/favorite-desktop.svg"}
                  width={18}
                  height={18}
                  alt="favorite"
                />
              </Link>

              <Button
                variant="green"
                className="flex gap-1 font-medium py-[7px] px-[17px] rounded-[6px]"
                onClick={() => setModal(true)}
              >
                <Image src="/logout.svg" width={20} height={20} alt="Login" />
                Login
              </Button>
            </div>
          </div>

          <div className="block relative xl:hidden">
            <Image
              src="/search-icon.svg"
              width={20}
              height={20}
              alt="search"
              className="absolute left-[12px] top-1/2 -translate-y-1/2 pointer-events-none"
            />

            <Search
              type="text"
              value={search}
              placeholder="Find your plants"
              className="pl-[40px] bg-[#F8F8F8] text-[#A5A5A5] text-[14px] w-[313px] h-[45px] rounded-[10px]"
              onChange={setSerach}
            />
          </div>

          <Button
            variant="gradient"
            className="block p-[12px] rounded-[14px] xl:hidden"
          >
            <Image src="/filter.svg" width={22} height={22} alt="filterIcon" />
          </Button>
        </div>
      </Container>
      {modal && <ModalLogin onClose={() => setModal(false)} />}
    </header>
  );
};
