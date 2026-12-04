
function Reviews() {
  const reviews = [
    {
      name: 'Alex Goncharov',
      location: 'Los Angeles, CA',
      image: '/assets/images/student-works-1.png',
      review:
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti cum excepturi eum, labore cupiditate possimus earum quibusdam ratione natus saepe architecto nulla distinctio, exercitationem reiciendis.',
    },
    {
      name: 'Andrew Smith',
      location: 'Fort Mill, SC',
      image: '/assets/images/student-works-1.png',
      review:
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti cum excepturi eum, labore cupiditate possimus earum quibusdam ratione natus saepe architecto nulla distinctio, exercitationem reiciendis.',
    },
  ]

  return (
    <section
      id="review"
      className="max-w-7xl mx-auto px-6 lg:px-12 py-2 xl:px-12"
    >
      <div
        className="flex flex-col sm:flex-row justify-between sm:items-center gap-5 mb-10"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        <h2 className="text-3xl md:text-4xl font-semibold mt-15 px-2 xl:px-0 xl:w-75">
          What Our Client are Saying
        </h2>

        <div className="inline-block self-start sm:self-end px-2 xl:px-7 py-3">
          <a
            href="#review"
            className="px-7 py-3 mr-5 bg-gray-100 text-black text-sm rounded-lg shadow-md hover:bg-gray-400 transition"
          >
            <i className="fa fa-arrow-left" aria-hidden="true"></i>
          </a>

          <a
            href="#review"
            className="px-7 py-3 bg-sky-400 text-white text-sm rounded-lg shadow-md hover:bg-blue-600 transition"
          >
            <i className="fa fa-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
      </div>

      <div
        className="grid grid-cols-1 sm:grid-cols-2 gap-8 pb-10 py-5"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        {reviews.map((item, index) => (
          <div
            key={index}
            data-aos="zoom-in-down"
            className="bg-white border border-gray-200 shadow-md relative shadow-amber-200 hover:shadow-lg rounded-2xl"
          >
            <span className="absolute top-1 right-1 text-amber-300 text-6xl">
              <i className="fa fa-quote-right"></i>
            </span>

            <div className="flex flex-row gap-4 py-6 px-5">
              <div className="size-15 rounded-full bg-amber-200 shadow-sm overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="size-full object-contain object-center"
                />
              </div>

              <div>
                <h3 className="text-lg font-medium">{item.name}</h3>
                <p>{item.location}</p>
              </div>
            </div>

            <p className="px-5 pb-4">{item.review}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Reviews