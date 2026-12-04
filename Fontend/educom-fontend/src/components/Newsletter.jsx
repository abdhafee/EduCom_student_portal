
function Newsletter() {
  const handleSubmit = (event) => {
    event.preventDefault()
    const email = event.target.email.value

    alert(`Thank you for subscribing: ${email}`)
    event.target.reset()
  }

  return (
    <section
      id="newsletter"
      className="max-w-7xl mx-auto px-6 lg:px-12 py-2 xl:px-12"
    >
      <div
        className="grid grid-cols-1 place-content-center gap-5 mb-15 mt-15 rounded-2xl bg-linear-to-r from-[#319ce968] backdrop-blur-md to-[#1683e954] px-6 py-16 md:py-20 text-center relative z-10 h-full"
        data-aos="zoom-in-down"
      >
        <img
          src="/assets/images/newsletter-img.png"
          alt="Newsletter background"
          className="absolute inset-0 w-full h-full z-0 object-cover object-center rounded-2xl"
        />

        <h1 className="text-2xl md:text-3xl lg:text-5xl text-white font-semibold z-10">
          Subscribe Us To Newsletter
        </h1>

        <p className="text-white text-md z-10 leading-6">
          Stay Updated with our educational news. We Promise not to
          <span className="block">spam mail update. Subscribe now</span>
        </p>

        <form
          onSubmit={handleSubmit}
          className="max-w-md w-full bg-white mx-auto rounded-full mt-5 flex shadow-lg p-1.5 z-10"
        >
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
            className="px-6 py-2 w-full min-w-0 border-0 bg-transparent outline-none"
          />

          <button
            type="submit"
            className="px-8 py-3 bg-amber-400 text-white text-sm md:text-md font-semibold rounded-full hover:bg-amber-600 transition"
          >
            Send
          </button>
        </form>
      </div>
    </section>
  )
}

export default Newsletter