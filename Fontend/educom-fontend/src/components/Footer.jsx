
function Footer() {
  return (
    <footer
      id="contact"
      className="bg-white pt-0 pb-2 md:pt-16 md:pb-8"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-2 xl:px-12">
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-x-20 md:gap-y-10 lg:gap-16"
          data-aos="zoom-in-down"
        >
          <div className="flex flex-col justify-center pt-8 md:pt-12 lg:pt-8 gap-5">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-sky-600">
              Edu<span className="text-amber-400">com</span>
            </h2>

            <p className="text-md max-w-64 leading-6">
              Solution for easy and flexible online learning, you can study anywhere through this platform.
            </p>

            <div className="flex flex-row gap-5">
              <a
                href="#"
                aria-label="Facebook"
                className="size-10 bg-white drop-shadow-md rounded-full text-xl text-sky-600 flex items-center justify-center hover:-translate-y-2 hover:duration-300"
              >
                <i className="fa-brands fa-facebook-f"></i>
              </a>

              <a
                href="#"
                aria-label="X"
                className="size-10 bg-white drop-shadow-md rounded-full text-xl text-sky-600 flex items-center justify-center hover:-translate-y-2 hover:duration-300"
              >
                <i className="fa-solid fa-x"></i>
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="size-10 bg-white drop-shadow-md rounded-full text-xl text-sky-600 flex items-center justify-center hover:-translate-y-2 hover:duration-300"
              >
                <i className="fa-brands fa-youtube"></i>
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-8 lg:pt-0">
            <h4 className="text-lg font-semibold">Programs</h4>
            <a href="#courses">Learning Module</a>
            <a href="#courses">Partnership</a>
            <a href="#courses">Event</a>
            <a href="#courses">Watch Demo</a>
          </div>

          <div className="flex flex-col gap-4 pt-8 lg:pt-0">
            <h4 className="text-lg font-semibold">About</h4>
            <a href="#home">Our Company</a>
            <a href="#contact">Career</a>
            <a href="#contact">Investor Relations</a>
            <a href="#contact">Social Impact</a>
          </div>

          <div className="flex flex-col gap-4 pt-8 lg:pt-0">
            <h4 className="text-lg font-semibold">Resources</h4>
            <a href="#contact">Contact</a>
            <a href="#contact">Give Feedback</a>
            <a href="#contact">System Status</a>
            <a href="#contact">Privacy Policy</a>
          </div>
        </div>

        <div className="border-t border-gray-100 mt-8 pt-7 text-center text-sm text-gray-700">
          © 2026 Educom. All Rights Reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer