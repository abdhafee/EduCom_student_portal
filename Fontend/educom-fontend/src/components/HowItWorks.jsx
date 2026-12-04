
const steps = [
  {
    title: "Set Your Plan",
    description:
      "We always stay organized for what we want to teach people. It always good.",
    icon: "fa-clipboard",
    color: "bg-[#effbff]",
    iconColor: "bg-[#69c9e8]",
  },
  {
    title: "Find Your Course",
    description:
      "We always stay organized for what we want to teach people. It always good.",
    icon: "fa-list-check",
    color: "bg-[#fffbea]",
    iconColor: "bg-amber-300",
  },
  {
    title: "Book Your Seat",
    description:
      "We always stay organized for what we want to teach people. It always good.",
    icon: "fa-chair",
    color: "bg-[#f3f2fa]",
    iconColor: "bg-[#8586bb]",
  },
  {
    title: "Get Certificate",
    description:
      "We always stay organized for what we want to teach people. It always good.",
    icon: "fa-certificate",
    color: "bg-[#fff3f3]",
    iconColor: "bg-[#ee9c9e]",
  },
]

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="max-w-7xl mx-auto -mt-2 px-6 lg:px-6 py-0"
      data-aos="zoom-in"
    >
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-semibold">
          How is work
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step) => (
          <div
            key={step.title}
            className={`${step.color} rounded-3xl p-8 text-center hover:-translate-y-2 transition duration-300`}
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div
              className={`w-14 h-14 ${step.iconColor} text-white rounded-full mx-auto flex items-center justify-center text-2xl shadow-sm`}
            >
              <i className={`fa-solid ${step.icon}`} aria-hidden="true"></i>
            </div>

            <h3 className="font-bold mt-5 text-base">
              {step.title}
            </h3>

            <p className="text-gray-500 text-xs leading-5 mt-3">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default HowItWorks
