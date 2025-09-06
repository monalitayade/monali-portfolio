"use client";

import Image from "next/image";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";

const Skills = () => {
  const skills = [
    { src: "/images/next-js.png", alt: "Next Js" }, 
      
      { src: "/images/react.png", alt: "React Js" },
      { src: "/images/typescript.png", alt: "Typescript" },
      { src: "/images/js.png", alt: "Javascript" },
      { src: "/images/tailwind-css.png", alt: "Tailwind CSS" },
      { src: "/images/sass.png", alt: "Sass/Scss" },
      { src: "/images/git.png", alt: "Git" },
  ]
  return (
    <div
      id="skills"
      className="w-full flex flex-col justify-center items-center px-[10%] mb-6 ipad:px-5">
      <div className="w-[200px] flex justify-center items-center text-2xl uppercase font-bold font-sans mb-7 relative after:content-[''] after:w-12 after:h-[4px] after:bg-[#FF6464] after:absolute after:-bottom-2 m-0 after:left-1/2 after:-translate-x-1/2 after:rounded">
        Skills
      </div>
      <div className="w-full flex mobile:flex-wrap justify-center">
        {
          skills?.map((skill, index) => (
            <div key={index} className="w-full  flex flex-col justify-center items-center p-3 mobile:w-1/2">
              <Image
                src={skill.src}
                width={70}
                height={50}
                alt={skill.alt}
                className="h-[50px] object-contain"
              />
              <div className="w-full text-[16px] text-center text-[#1d1d1d]">
                {skill.alt}
              </div>
            </div>

          ))
        }
        {/* <div className="w-full  flex flex-col justify-center items-center p-3 mobile:w-1/2">
          <Image
            src="/images/next-js.png"
            width={70}
            height={50}
            alt="react"
            className="h-[50px] object-contain"
          />
          <div className="w-full text-[16px] text-center text-[#1d1d1d]">
            Next Js
          </div>
        </div>

        <div className="w-full  flex flex-col justify-center items-center p-3">
          <Image src="/images/react.png" width={50} height={50} alt="react" />
          <div className="w-full text-[16px] text-center text-[#1d1d1d]">
            React Js
          </div>
        </div>
        <div className="w-full  flex flex-col justify-center items-center p-3">
          <Image
            src="/images/typescript.png"
            width={50}
            height={50}
            alt="react"
          />
          <div className="w-full text-[16px] text-center text-[#1d1d1d]">
            Typescript
          </div>
        </div>

        <div className="w-full  flex flex-col justify-center items-center p-3">
          <Image src="/images/js.png" width={50} height={50} alt="react" />
          <div className="w-full text-[16px] text-center text-[#1d1d1d]">
            Javascript
          </div>
        </div>

        <div className="w-full  flex flex-col justify-center items-center p-3">
          <Image
            src="/images/tailwind-css.png"
            width={50}
            height={50}
            alt="react"
            className="h-[50px] object-contain"
          />
          <div className="w-full text-[16px] text-center text-[#1d1d1d]">
            Tailwind css
          </div>
        </div>

        <div className="w-full flex flex-col justify-center items-center p-3">
          <Image src="/images/sass.png" width={50} height={50} alt="react" />
          <div className="w-full text-[16px] text-center text-[#1d1d1d]">
            Sass/Scss
          </div>
        </div>
        <div className="w-full flex flex-col justify-center items-center p-3">
          <Image src="/images/git.png" width={50} height={50} alt="react" />
          <div className="w-full text-[16px] text-center text-[#1d1d1d]">
            Git
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default Skills;
