"use client";

import React from "react";
import Image from "next/image";
import Logo from "/images/logo.png";

const Navbar = () => {
  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div className="w-full flex bg-white justify-center items-center shadow-md px-[10%] py-[10px]">
      <div className="w-[90px] rounded-full block">
        <Image src="/images/logo.png" className="rounded-full w-full block" alt="logo" width={80} height={80} />
      </div>
      <ul className="w-full flex justify-center items-center">
        <li className="inline-block py-2 px-4 font-sans font-semibold">
          <a href="#" onClick={() => scrollToSection("home")}>
            Home
          </a>
        </li>
        <li className="inline-block py-2 px-4 font-sans font-semibold">
          <a href="#" onClick={() => scrollToSection("projects")}>
            Projects
          </a>
        </li>
        <li className="inline-block py-2 px-4 font-sans font-semibold">
          <a href="#" onClick={() => scrollToSection("skills")}>
            Skills
          </a>
        </li>
        <li className="inline-block py-2 px-4 font-sans font-semibold">
          <a href="#" onClick={() => scrollToSection("experience")}>
            Experience
          </a>
        </li>
        <li className="inline-block py-2 px-4 font-sans font-semibold">
          <a href="#" onClick={() => scrollToSection("contact")}>
            Contact
          </a>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
