
function Access() {
  return (
    <section
      id="access"
      className="max-w-7xl mx-auto px-6 lg:px-12 py-2 xl:py-0 xl:px-12"
    >
      <div className="grid grid-cols-1 xl:grid-cols-2 items-center gap-x-10">

        {/* Left side image */}
        <div
          className="w-full sm:max-w-screen h-full xl:h-[80vh] flex justify-center items-center relative"
          data-aos="zoom-in"
        >
          <div
            className="absolute top-20 right-30 md:top-70 md:right-90 lg:top-110 lg:right-150 xl:top-45 xl:right-90 z-5"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <svg
              width="600"
              height="100"
              viewBox="0 0 150 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M-10 82 C35 85 43 18 87 10 C126 2 137 83 176 74 C205 67 218 32 245 40 C275 48 290 83 490 890"
                stroke="#E9BD42"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <img
            src="/assets/images/student-works-1.png"
            alt="Student learning online"
            className="w-screen h-full object-contain aspect-3/4 object-center z-10"
            data-aos="fade-up"
            data-aos-delay="200"
          />
        </div>

        {/* Right side content */}
        <div className="flex flex-col gap-3 md:items-center xl:items-start xl:justify-center h-full">

          <h2 className="text-3xl md:text-5xl lg:text-7xl xl:text-5xl font-semibold leading-tight">
            Access to everything
            <span className="block">for everyone</span>
          </h2>

          <p className="text-gray-500 text-md lg:text-xl leading-6 mt-5 xl:w-125 wrap-break-word">
            Easy secure access to digital learning resources should be the status in the education.
          </p>

          <div className="grid grid-cols-2 gap-y-4 gap-x-6 mt-6 text-md md:text-lg lg:text-xl xl:text-[1.2rem] font-medium">

            <div>
              <span className="text-sky-400">
                <i className="fa-solid fa-circle-check"></i>
              </span>{" "}
              World-class
            </div>

            <div>
              <span className="text-sky-400">
                <i className="fa-solid fa-circle-check"></i>
              </span>{" "}
              Flexible
            </div>

            <div>
              <span className="text-sky-400">
                <i className="fa-solid fa-circle-check"></i>
              </span>{" "}
              Affordable
            </div>

            <div>
              <span className="text-sky-400">
                <i className="fa-solid fa-circle-check"></i>
              </span>{" "}
              Job-relevant
            </div>

          </div>

          <a
            href="#courses"
            className="inline-block mt-8 px-8 py-3 md:w-full xl:w-38 bg-sky-400 text-white text-md font-medium rounded-full shadow-md hover:bg-blue-600 transition text-center"
          >
            Get Started
          </a>

        </div>
      </div>
    </section>
  )
}

export default Access
