
function Hero() {
  return (
    <section
      id="home"
      className="bg-[linear-gradient(158deg,#FFFBEB_49%,#FFFFFF_55%)] overflow-hidden"
    >
      <div
        className="grid grid-cols-1 xl:grid-cols-2 md:max-w-7xl md:m-auto px-5 h-screen"
        data-aos="fade-up"
      >
        <div className="flex flex-col gap-3 md:items-center xl:items-start">

          <div className="mt-5">
            <div className="relative top-15 right-5 md:right-4">
              <svg width="65" height="65" viewBox="0 0 65 65" fill="none">
                <g stroke="#E9BD42" strokeWidth="3.5" strokeLinecap="round">
                  <path d="M14 9 L18 20" />
                  <path d="M36 5 L35 17" />
                  <path d="M6 29 L17 32" />
                  <path d="M22 25 L26 30" />
                </g>
              </svg>
            </div>

            <h1
              className="px-4 md:px-0 text-2xl sm:text-3xl md:text-4xl md:mt-2 lg:text-7xl font-semibold leading-tight tracking-tight wrap-break-word w-[500px] relative"
              data-aos="fade-up"
            >
              A New Way of Digital Literacy
            </h1>

            <svg
              className="w-[350px] md:w-[400px] h-[35px]"
              viewBox="120 10 100 35"
              fill="none"
            >
              <path
                d="M-45 30 C105 18 200 15 559 20 S320 590 150"
                stroke="#E9BD42"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="flex flex-col gap-4">
            <p
              className="text-gray-500 text-xl leading-6 mt-5 max-w-lg mx-auto md:mx-0"
              data-aos="fade-up"
            >
              A Solution for easy and flexible online learning, you can study
              anywhere through this platform.
            </p>

            <div
              className="flex items-center justify-center md:justify-center lg:justify-center xl:justify-start gap-5 mt-7"
              data-aos="fade-up"
            >
              <button className="px-7 py-3 bg-sky-400 text-white text-lg font-semibold rounded-full shadow-md hover:bg-blue-600 transition">
                Get Started
              </button>

              <button className="w-14 h-14 drop-shadow-md bg-amber-300 text-white rounded-full flex items-center justify-center text-xl hover:bg-yellow-500 transition">
                <i className="fa fa-play" aria-hidden="true"></i>
              </button>
            </div>

            <div className="flex flex-wrap justify-center md:justify-start gap-x-5 gap-y-3 mt-8 text-lg font-medium text-gray-700">
              <span>
                <span className="text-sky-400">
                  <i className="fa-solid fa-circle-check"></i>
                </span> Experienced mentor
              </span>

              <span>
                <span className="text-sky-400">
                  <i className="fa-solid fa-circle-check"></i>
                </span> Quality Videos
              </span>

              <span>
                <span className="text-sky-400">
                  <i className="fa-solid fa-circle-check"></i>
                </span> Affordable prices
              </span>
            </div>
          </div>
        </div>

        <div className="max-w-screen h-full flex justify-center items-center">
          <img
            src="/assets/images/student-hero-1.png"
            alt="Student learning online"
            className="w-screen h-full object-cover aspect-3/4 object-top"
            data-aos="fade-left"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero;
