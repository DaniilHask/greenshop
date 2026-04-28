"use client";

import { useState } from "react";
import { Modal } from "./Modal";
import { InputUse } from "../Input/InputUse";
import { Button } from "../Button/Button";
import Image from "next/image";

type Props = {
  onClose: () => void;
};

const Divider = ({ text }: { text: string }) => (
  <div className="flex items-center gap-3 w-[300px] mt-4">
    <div className="flex-1 h-[1px] bg-gray-300" />
    <span className="text-[13px] text-[#3D3D3D] whitespace-nowrap">
      {text}
    </span>
    <div className="flex-1 h-[1px] bg-gray-300" />
  </div>
);

const SocialButtons = () => (
  <>
    <Button variant="invise">
      <Image
        src="/button/google-icon.svg"
        width={20}
        height={20}
        alt="Google icon"
      />
      Continue with Google
    </Button>

    <Button variant="invise">
      <Image
        src="/button/facebook-icon.svg"
        width={20}
        height={20}
        alt="Facebook icon"
      />
      Continue with Facebook
    </Button>
  </>
);

const LoginForm = () => (
  <>
    <div className="text-[#3D3D3D] text-[13px]">
      Enter your username and password to login.
    </div>

    <InputUse type="email" placeholder="Enter your email address" />
    <InputUse type="password" placeholder="Password" />

    <Button
      variant="green"
      className="w-[300px] h-[45px] rounded-[5px] mt-[30px]"
    >
      Login
    </Button>

    <Divider text="Or login with" />
    <SocialButtons />
  </>
);

const RegisterForm = () => (
  <>
    <div className="text-[#3D3D3D] text-[13px]">
      Enter your email and password to register.
    </div>

    <InputUse type="text" placeholder="Username" />
    <InputUse type="email" placeholder="Enter your email address" />
    <InputUse type="password" placeholder="Password" />
    <InputUse type="password" placeholder="Confirm Password" />

    <Button
      variant="green"
      className="w-[300px] h-[45px] rounded-[5px] mt-[30px]"
    >
      Register
    </Button>

    <Divider text="Or register with" />
    <SocialButtons />
  </>
);

export const ModalLogin = ({ onClose }: Props) => {
  const [tab, setTab] = useState<"login" | "register">("login");

  return (
    <Modal onClose={onClose}>
      <div className="flex justify-center items-center gap-6 pt-8">
        <button
          onClick={() => setTab("login")}
          className={`text-[20px] transition ${
            tab === "login" ? "text-green-500" : "text-[#3D3D3D]"
          }`}
        >
          Login
        </button>

        <div className="w-[1px] h-[16px] bg-[#3D3D3D]" />

        <button
          onClick={() => setTab("register")}
          className={`text-[20px] transition ${
            tab === "register" ? "text-green-500" : "text-[#3D3D3D]"
          }`}
        >
          Register
        </button>
      </div>

      <div className="mt-6 flex items-center flex-col gap-4">
        {tab === "login" ? <LoginForm /> : <RegisterForm />}
      </div>
    </Modal>
  );
};