
import { useState } from 'react'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header
      className="sticky top-0 z-50 bg-[#FFFBEB]"
      data-aos="zoom-in"
    >
      <nav className="flex justify-between md:justify-around items-center h-20 px-8 md:px-0">

        <h2
          className="text-xl lg:text-2xl font-extrabold text-sky-600 ml-0 md:-ml-5"
          data-aos="fade-up"
        >
          Edu<span className="text-amber-400">com</span>
        </h2>

        <ul className="text-md hidden md:flex lg:flex gap-5 font-medium lg:text-[1.1rem]">
          <li>
            <a className="text-gray hover:text-sky-400 transition" href="#">
              Home
            </a>
          </li>
          <li>
            <a className="text-gray hover:text-sky-400 transition" href="/courses">
              Courses <i className="fa-solid fa-angle-down"></i>
            </a>
          </li>
          <li>
            <a className="text-gray hover:text-sky-400 transition" href="/teacher">
              Teacher
            </a>
          </li>
          <li>
            <a className="text-gray hover:text-sky-400 transition" href="#contact">
              Contact
            </a>
          </li>
        </ul>

        <div>
          <button className="invisible md:visible lg:visible px-6 py-2.5 bg-sky-400 text-white text-sm rounded-full shadow-md hover:bg-blue-600 transition sm:text-[10px] md:text-base lg:text-base">
            Sign In <i className="fa fa-arrow-right" aria-hidden="true"></i>
          </button>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden"
        >
          <i className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
        </button>

      </nav>

      <div className={`${menuOpen ? 'block' : 'hidden'} md:hidden bg-[#FFFBEB]`}>
        <ul className="flex flex-col gap-5 p-5">
          <li><a className="text-gray hover:text-sky-400 transition" href="#">Home</a></li>
          <li><a className="text-gray hover:text-sky-400 transition" href="/courses">Courses</a></li>
          <li><a className="text-gray hover:text-sky-400 transition" href="/teacher">Teacher</a></li>
          <li><a className="text-gray hover:text-sky-400 transition" href="#contact">Contact</a></li>
        </ul>

        <div className="flex flex-col p-2.5 gap-5">
          <button className="visible md:invisible lg:invisible px-6 py-2.5 bg-sky-400 text-white text-sm rounded-full shadow-md hover:bg-blue-600 transition">
            Sign In <i className="fa fa-arrow-right" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
