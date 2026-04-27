import Container from "../../layout/Container";
import { plants } from "../../data/plants";
import { contacts } from "../../data/contacts";
import { menu } from "../../data/menu";
import Image from "next/image";
import { Input } from "../Input/Input";
import { Logo } from "../Header/Logo/Logo";

export const FooterDesktop = () => {
  const social = menu.find((s) => s.id === "social");
  const payments = menu.find((s) => s.id === "payments");

  return (
    <footer>
      <Container className="flex justify-center flex-col px-[120px] pt-25">
        <div className="bg-[#FBFBFB] w-full flex py-6.25">
          <nav className="w-full">
            <ul className="flex items-start">
              {plants.map((item, index) => (
                <li
                  key={item.id}
                  className={`
            px-[31px]
            ${index !== plants.length - 1 ? "border-r border-gray-200" : ""}
          `}
                >
                  <div className="py-[17px]">
                    <div className="w-[74px] h-[74px] flex items-center justify-center">
                      <Image
                        src={item.image}
                        width={74}
                        height={74}
                        alt="Plant image"
                        className="object-contain"
                      />
                    </div>

                    <h2 className="text-[#3D3D3D] font-bold text-[17px] pt-[10px]">
                      {item.title}
                    </h2>

                    <p className="text-[#727272] text-[14px] w-[204px]">
                      {item.subtitle}
                    </p>
                  </div>
                </li>
              ))}

              <li className="max-w-[354px] mt-[27px] pl-[31px]">
                <h2 className="text-[#3D3D3D] font-bold text-[17px]">
                  Would you like to join newsletters?
                </h2>

                <div className="mt-[10px]">
                  <Input />
                </div>

                <p className="text-[#727272] text-[13px] w-[354px] mt-[10px]">
                  We usually post offers and challenges in newsletter. We’re
                  your online houseplant destination. We offer a wide range of
                  houseplants and accessories shipped directly from our
                  (green)house to yours!
                </p>
              </li>
            </ul>
          </nav>
        </div>

        <div className="bg-[#46A3581A] w-full p-[27px] flex items-center border-y-1 border-[rgb(70,163,88, 20%)]">
          <Logo />

          <nav className="pl-[100px]">
            <ul className="flex gap-[70px]">
              {contacts.map((item, index) => (
                <li
                  key={item.id}
                  className={`flex gap-[10px] items-center ${
                    index === 0 ? "w-[200px] h-[44px]" : ""
                  }`}
                >
                  <Image
                    src={item.image}
                    width={20}
                    height={20}
                    alt="Contact icon"
                  />
                  <p className="text-[#3D3D3D] text-[14px]">{item.adress}</p>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="py-[30px] bg-[#FBFBFB] border-b-1 border-[rgb(70,163,88, 20%)]">
          <nav>
            <ul className="flex gap-[139px] pl-[29px]">
              {menu
                .filter((section) => section.type === "links")
                .map((section) => (
                  <li key={section.id}>
                    <h3 className="text-[#3D3D3D] text-[18px] font-bold mb-[10px]">
                      {section.title}
                    </h3>

                    <ul className="space-y-[6px]">
                      {section.list.map((link) => (
                        <li key={link.id} className="text-[#3D3D3D]">
                          {link.label}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              <div className="flex flex-col gap-[33px]">
                {social && social.type === "icons" && (
                  <li>
                    <h3 className="text-[#3D3D3D] text-[18px] font-bold mb-[10px]">
                      Social Media
                    </h3>

                    <ul className="flex gap-[10px] items-center">
                      {social.list.map((icon) => (
                        <li key={icon.id}>
                          <a
                            href={icon.href}
                            className="w-[30px] h-[30px] flex items-center justify-center rounded-[4px] bg-white border border-[#EAEAEA] hover:bg-[#46A358] transition"
                          >
                            <Image
                              src={icon.icon}
                              width={14}
                              height={14}
                              alt="social icon"
                              className="object-contain"
                            />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </li>
                )}

                {payments && payments.type === "image" && (
                  <li className="flex flex-col">
                    <h3 className="text-[#3D3D3D] text-[18px] font-bold">
                      We accept
                    </h3>

                    <Image
                      src={payments.image}
                      width={224}
                      height={26}
                      alt="payments"
                    />
                  </li>
                )}
              </div>
            </ul>
          </nav>
        </div>
        <p className="text-center text-[#3D3D3D] text-[14px] py-[13px]">
          © 2021 GreenShop. All Rights Reserved.
        </p>
      </Container>
    </footer>
  );
};
