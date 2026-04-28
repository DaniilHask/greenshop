"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type ModalProps = {
  children: React.ReactNode;
  onClose: () => void;
};

export const Modal = ({ children, onClose }: ModalProps) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const enterTimeout = setTimeout(() => {
      setShow(true);
    }, 10);

    return () => {
      document.body.style.overflow = "auto";
      clearTimeout(enterTimeout);
    };
  }, []);

  const handleClose = () => {
    setShow(false);

    setTimeout(() => {
      onClose();
    }, 200);
  };

  return (
    <div
      className={`fixed inset-0 bg-black/50 flex items-center justify-center z-50
      transition-opacity duration-200
      ${show ? "opacity-100" : "opacity-0"}`}
    >
      <div
        className={`relative bg-white w-[500px] h-auto border-b-[10px] border-[#46A358] p-4 pb-[40px]
        transition-all duration-200 ease-out
        ${show ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}
      >
        <button
          onClick={handleClose}
          className="absolute top-4 right-4"
        >
          <Image src="/X.svg" width={18} height={18} alt="Close icon" />
        </button>

        {children}
      </div>
    </div>
  );
};