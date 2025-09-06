import Image from "next/image";
import React from "react";

const Hero = () => {
  return (
    <div id="home" className="w-full flex justify-center items-center px-[10%] ipad:px-5">
      <div className="w-full flex py-[20px] mobile:flex-col-reverse mobile:justify-between mobile:items-center">
        <div className="w-[50%] mx-auto mobile:w-full mobile:flex mobile:flex-col mobile:justify-center ">
          <h1 className="font-sans text-4xl font-bold text-left mb-4 mobile:text-3xl mobile:mb-2">
            Hi, I am Monali, <div className="text-4xl font-sans text-gray-800 whitespace-nowrap overflow-hidden border-r-4 border-black mobile:text-3xl  animate-typing">Frontend Developer</div>
          </h1>
          <p className="text-left text-md mb-4">
            I have strong knowledge and hands-on experience in HTML, CSS,
            JavaScript, jQuery, React.js, and Next.js. I specialize in building
            responsive and user-friendly web applications, ensuring clean code
            and modern UI/UX practices.
          </p>
          <div className="w-full flex items-center mb-2">
            <Image
              src="/images/location.svg"
              alt="location"
              width={20}
              height={20}
              priority // Loads image faster
            />
            <div className="font-sans text-md ml-1">Navi Mumbai, India</div>
          </div>
          <div className="w-full flex items-center mb-2">
            <div className="w-[10px] h-[10px] bg-green-500 rounded-full"></div>
            <div className="font-sans text-md ml-1">
              Available for freelancing
            </div>
          </div>
          <button className="w-auto py-2 px-3 bg-[#FF6464] text-white font-bold mt-9">
            Download Resume
          </button>
        </div>
        <div className="w-[50%] mx-auto mobile:w-full mobile:flex mobile:justify-center mobile:ml-0">
          <div className="w-[250px] h-[250px] mx-auto ipad:mr-0 mobile:w-[200px] mobile:ml-0">
            <Image
              src="/images/Monali_Professional.png"
              alt="Hero"
              width={250}
              height={250}
              className="rounded-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
