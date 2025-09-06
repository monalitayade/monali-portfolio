import React from "react";

const Experience = () => {
  return (
    <div
      id="experience"
      className="w-full flex flex-col justify-center items-center bg-[#EDF7FA] py-[46px] px-[10%] pb-9 ipad:px-5">
      <div className="w-[200px] flex justify-center items-center text-2xl uppercase font-bold font-sans mb-7 relative after:content-[''] after:w-12 after:h-[4px] after:bg-[#FF6464] after:absolute after:-bottom-2 m-0 after:left-1/2 after:-translate-x-1/2 after:rounded">
        Experience
      </div>
      <p className="w-auto font-sm text-[#000] font-sans">
        Here is quick summary of my recent experience
      </p>
      <div className="w-[75%] flex flex-wrap justify-center items-center py-6 mobile:w-full">
        <div className="w-full flex justify-around relative">
          <div className="w-[65%] h-[1px] bg-[#ccc] absolute top-[14px] mobile:w-[90%]"></div>
          <div className="w-auto  flex flex-col justify-center items-center mobile:items-start">
            <div className="w-[30px] h-[30px] bg-white border border-[#ccc] rounded-full flex justify-center items-center">
              <div className="w-[15px] h-[15px] bg-[#ccc] rounded-full"></div>
            </div>
            <div className="w-auto flex flex-col justify-center items-center text-center mobile:text-left">
              <div className="w-full text-sm text-[#4d4d4d] font-sans">
                2019-2021
              </div>
              <div className="w-full text-sm text-[#000] font-sans">
                HTML Developer
              </div>
              <div className="w-full text-sm text-[#000] font-sans">
                (Fermion Infotech)
              </div>
            </div>
          </div>
          <div className="w-auto flex flex-col justify-center items-center text-center">
            <div className="w-[30px] h-[30px] bg-white border border-[#ccc] rounded-full flex justify-center items-center">
              <div className="w-[15px] h-[15px] bg-[#ccc] rounded-full"></div>
            </div>
            <div className="w-auto flex flex-col justify-center items-center">
              <div className="w-full text-sm text-[#4d4d4d] font-sans">
                2021-2025
              </div>
              <div className="w-full text-sm text-[#000] font-sans">
                Frontend Developer
              </div>
              <div className="w-full text-sm text-[#000] font-sans">
                (Fermion Infotech)
              </div>
            </div>
          </div>
          <div className="w-auto flex flex-col justify-center items-center text-center mobile:items-end mobile:justify-start">
            <div className="w-[30px] h-[30px] bg-white border border-[#ccc] rounded-full flex justify-center items-center">
              <div className="w-[15px] h-[15px] bg-[#ccc] rounded-full"></div>
            </div>
            <div className="w-auto flex flex-col justify-center items-center mobile:text-right">
              <div className="w-full text-sm text-[#4d4d4d] font-sans">
                2025-present
              </div>
              <div className="w-full text-sm text-[#000] font-sans">
                Sr.Frontend Developer
              </div>
              <div className="w-full text-sm text-[#000] font-sans">
                (Fermion Infotech)
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
