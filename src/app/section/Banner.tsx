"use client";

import { useEffect, useState } from "react";
import Container from "../layout/Container";
import { Button } from "../components/Button/Button";
import Image from "next/image";

const slides = [
  {
    title: "Let’s make a better",
    highlight: "planet",
    description:
      "We are an online plant shop offering a wide range of cheap and trendy plants.",
    desktopImage: "/img/plant-desktop.png",
    desktopSmall: "/img/plant-desktop-small.png",
    layout: "left",
  },
  {
    title: "Your own",
    highlight: "green space",
    description:
      "Discover modern plants that bring life and freshness to your home.",
    desktopImage: "/img/plant-desktop.png",
    desktopSmall: "/img/plant-desktop-small.png",
    layout: "reverse",
  },
  {
    title: "Make your home",
    highlight: "alive",
    description:
      "Stylish plants for any space. Improve air quality and enjoy nature.",
    desktopImage: "/img/plant-desktop.png",
    desktopSmall: "/img/plant-desktop-small.png",
    layout: "left",
  },
];

export default function Banner() {
  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section className="pt-[17px] overflow-hidden">
      <Container className="px-[16px] xl:px-[120px]">
        <div className="relative overflow-hidden rounded-[20px] xl:rounded-[30px]">

          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${index * 100}%)`,
            }}
          >
            {slides.map((slide, i) => (
              <div
                key={i}
                className={`
                  min-w-full 
                  flex items-center
                  p-[20px] xl:p-[40px]
                  bg-[rgb(148,191,157,50%)] xl:bg-[#F5F5F580]
                  ${slide.layout === "reverse" ? "flex-row-reverse" : "flex-row"}
                `}
              >

                <div className="flex flex-col justify-center w-1/2 xl:w-1/2">
                  <h2 className="text-[10px] xl:text-[14px] uppercase text-[#3D3D3D]">
                    Welcome to GreenShop
                  </h2>

                  <h1 className="text-[20px] sm:text-[26px] md:text-[36px] xl:text-[70px] leading-tight pt-[10px]">
                    {slide.title}{" "}
                    <span className="text-[#46A358]">
                      {slide.highlight}
                    </span>
                  </h1>

                  <p className="text-[#727272] text-[12px] sm:text-[13px] xl:text-[14px] pt-[6px] max-w-[90%]">
                    {slide.description}
                  </p>

                  <div className="pt-[12px] xl:pt-[40px]">
                    <Button
                      variant="green"
                      className="px-[18px] py-[6px] xl:px-[27px] xl:py-[9px] rounded-[6px]"
                    >
                      SHOP NOW
                    </Button>
                  </div>
                </div>

                <div className="relative w-1/2 flex items-center justify-center">
                  <div className="relative w-[180px] h-[180px] sm:w-[240px] sm:h-[240px] md:w-[300px] md:h-[300px] xl:w-[518px] xl:h-[518px]">
                    <Image
                      src={slide.desktopImage}
                      alt="plant"
                      fill
                      className="object-contain"
                      priority
                    />
                  </div>

                  <div className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 xl:bottom-10 xl:right-10 w-[60px] h-[60px] sm:w-[80px] sm:h-[80px] xl:w-[120px] xl:h-[120px]">
                    <Image
                      src={slide.desktopSmall}
                      alt="small plant"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>

              </div>
            ))}
          </div>

          <div className="absolute bottom-3 xl:bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === index ? "bg-[#46A358]" : "bg-gray-300"
                }`}
              />
            ))}
          </div>

        </div>

      </Container>
    </section>
  );
}