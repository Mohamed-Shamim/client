import React from "react";
import { Logo } from "./Logo";
import { FooterPhysics } from "./FooterPhysics";
import { boardUrls, navLinks } from "@/constants/intext";
import Image from "next/image";

const Footer = () => {
  const boardTextureUrls = boardUrls
    .map((item) => item.skateboard)
    .filter((url): url is string => Boolean(url));

  return (
    <footer className=" relative bg-teaxture bg-zinc-900 text-white overflow-hidden">
      <div className="relative h-[90vh] p-12 md:aspect-auto ">
        <Image
          src="/all-board/pexels-artempodrez-4816744.jpg"
          alt=""
          fill
          className="object-center absolute inset-0 h-full w-full object-cover"
        />
        <Logo className="pointer-events-none relative h-16 mix-blend-exclusion md:h-20" />

        <FooterPhysics
          boardTextureURLs={boardTextureUrls}
          className="absolute inset-0 overflow-hidden z-30 "
        />
      </div>
      <ul className="flex flex-wrap justify-center gap-8 text-lg py-7">
        {navLinks.map((nav) => (
          <li key={nav.href} className="text-lg font-semibold cursor-pointer">
            {nav.label}
          </li>
        ))}
      </ul>
    </footer>
  );
};

export default Footer;
