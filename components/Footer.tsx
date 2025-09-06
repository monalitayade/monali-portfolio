import React from "react";
import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <footer id="footer" className="text-center p-4 bg-gray-100 font-sans mt-8">
      <div className="flex font-sans justify-center items-center">
        <a
          href="https://github.com/monalitayade/"
          target="_blank"
          className="pr-2 flex">
          <Image src="/images/git.svg" width={20} height={20} alt="react" />
        </a>{" "}
        |
        <a
          href="https://www.linkedin.com/in/monali-tayade-873577166"
          target="_blank"
          className="pl-2 flex">
          <Image
            src="/images/linked-in.svg"
            width={20}
            height={20}
            alt="react"
          />
        </a>
      </div>
      <p>© {new Date().getFullYear()} Monali Tayade. All Rights Reserved.</p>
    </footer>
  );
};

export default Footer;
