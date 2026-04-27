"use client"

import { FooterMobile } from "./FooterMobile";
import { FooterDesktop } from "./FooterDesktop";
import { useEffect, useState } from "react";

export const Footer = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1280);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return isMobile ? <FooterMobile /> : <FooterDesktop />;
};
