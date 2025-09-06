import React from "react";

const FeaturedWork = () => {
  const myProjects = [
    {
      title: "Sony - Shark Tank ",
      description:
        "Developed a fast, responsive microsite for online pitching, helping startups showcase ideas to investors with a sleek one-page design, video integration, secure forms, and optimized performance for live demos and events.",
      year: "2025 - Present",
    },
    {
      title: "Sony - KBC ",
      description:
        "Built the Sony KBC web platform using Node.js and EJS, delivering a dynamic, responsive user experience with secure data handling, API integrations, and high performance under heavy traffic.",
      year: "2025 - Present",
    },
    {
      title: "IndiaCircus - E-commerce Website",
      description:
        "Contributed to developing the frontend UI using HTML, CSS, JavaScript, jQuery, ensuring a responsive and user-friendly design for seamless shopping experience.",
      year: "2024 - Present",
    },
    {
      title: "Times Now News - News Portal",
      description:
        "Worked as a React.js Developer, responsible for building and enhancing dynamic UI components, optimizing performance, and ensuring responsive design to deliver a seamless user experience across devices.",
      year: "2023-2024",
    },
  ]
  return (
    <div
      id="projects"
      className="w-full flex flex-col justify-center items-center bg-[#EDF7FA] py-[45px] px-[10%] ipad:px-5">
      <div className="w-[200px] flex justify-center items-center text-2xl uppercase font-bold font-sans mb-7 relative  after:content-[''] after:w-12 after:h-[4px] after:bg-[#FF6464] after:absolute after:-bottom-2 m-0 after:left-1/2 after:-translate-x-1/2 after:rounded">
        Projects
      </div>
      <div className="w-full flex flex-wrap justify-start items-center [&>*:nth-child(3n)]:mr-0">
        {
          myProjects.map((projects, map) => (
            <div className="min-h-[235px] w-[calc((100%-40px)/3)] mr-[20px] flex rounded-[4px] border-[1px] bg-white shadow-md border-[#ccc] p-3 mb-[20px] mobile:w-full mobile:mr-0">
          {/* <div className="w-[20%]">
            <img
              src="https://dummyimage.com/246x180/000/fff"
              alt="Hero"
              className="w-full"
            />
          </div> */}
          <div className="w-full flex">
            <div className="w-full ml-5">
              <div className="text-xl font-semibold font-sans">
               {projects?.title}
              </div>
              <div className="w-full flex flex-wrap my-2">
                <div className="w-auto bg-black text-sm text-white text-center rounded-full py-1 px-5 mr-3">
                {projects?.year}
                </div>
                {/* <div className="w-auto text-[#1d1d1d] capitalize">
                  Dashboard
                </div> */}
                <div className="w-full text-sm my-2">
                {projects?.description}
                </div>
              </div>
            </div>
          </div>
        </div>
          ))
        }
        
      </div>
    </div>
  );
};

export default FeaturedWork;
