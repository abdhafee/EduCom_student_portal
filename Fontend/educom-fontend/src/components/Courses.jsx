import { useEffect, useState } from 'react'

const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:1337'
).replace(/\/$/, '')

// Local images used when a Strapi upload is missing or fails to load
const getFallbackImage = (course) => {
  const slug = course.slug?.toLowerCase() || ''

  if (slug.includes('figma')) return '/assets/images/figma.jpg'
  if (slug.includes('python')) return '/assets/images/python.jpg'
  if (slug.includes('marketing')) return '/assets/images/digital-marketing.jpg'

  return '/assets/images/student-hero-1.png'
}

const getCourseImage = (course) => {
  // Strapi 5 returns a flat object; Strapi 4 nests it under data.attributes
  const media =
    course.thumbnail?.data?.attributes ||
    course.thumbnail?.data ||
    course.thumbnail

  // Prefer a mid-size version to keep downloads small
  const url =
    media?.formats?.medium?.url ||
    media?.formats?.small?.url ||
    media?.url

  if (!url) return getFallbackImage(course)

  return url.startsWith('http') ? url : `${API_URL}${url}`
}

const getDescription = (description) => {
  if (typeof description === 'string') return description

  if (Array.isArray(description)) {
    return description
      .flatMap((block) =>
        (block.children || []).map((child) => child.text || '')
      )
      .join(' ')
  }

  return ''
}

function Courses() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch(`${API_URL}/api/courses?populate=*`)

        if (!response.ok) {
          throw new Error(`Failed to load courses (${response.status})`)
        }

        const result = await response.json()
        setCourses(result.data || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchCourses()
  }, [])

  return (
    <section
      id="courses"
      className="max-w-7xl mx-auto px-6 lg:px-12 py-2 xl:py-0 xl:px-12"
    >
      <div
        className="flex flex-col sm:flex-row justify-between sm:items-center gap-5 mb-10"
        data-aos="fade-up"
      >
        <div>
          <h2 className="text-3xl md:text-4xl font-semibold mt-10 md:mt-0">
            Our Latest Courses
          </h2>

          <p className="text-gray-500 text-md leading-6 mt-4 max-w-md">
            Choose from 500+ online video courses with new additions
            published every month.
          </p>
        </div>

        <a
          href="#all-courses"
          className="inline-block sm:self-center px-7 py-3 bg-sky-400 text-white text-sm rounded-full shadow-md hover:bg-blue-600 transition"
        >
          View More
        </a>
      </div>

      {loading && (
        <p className="text-center py-10 text-gray-500">Loading courses...</p>
      )}

      {error && <p className="text-center py-10 text-red-500">{error}</p>}

      {!loading && !error && courses.length === 0 && (
        <p className="text-center py-10 text-gray-500">
          No courses available.
        </p>
      )}

      {!loading && !error && courses.length > 0 && (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pb-10"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          {courses.map((course) => (
            <article
              key={course.documentId || course.id}
              data-aos-easing="ease-out-cubic"
              data-aos-duration="2000"
              className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-lg transition duration-700"
            >
              <img
                src={getCourseImage(course)}
                alt={course.title}
                loading="lazy"
                onError={(e) => {
                  // Uploaded file is missing on the server: use the local image
                  const fallback = getFallbackImage(course)
                  if (!e.currentTarget.src.endsWith(fallback)) {
                    e.currentTarget.src = fallback
                  }
                }}
                className="w-full h-50 bg-amber-100 object-cover"
              />

              <div className="p-6">
                <p className="text-sm text-gray-400 font-medium mb-4">
                  {course.category}
                </p>

                <h3 className="text-lg font-semibold">{course.title}</h3>

                <p className="text-sm text-gray-500 mt-3">
                  {getDescription(course.description)}
                </p>

                <div className="flex flex-row flex-wrap justify-start items-center gap-5 mt-5 text-sm text-gray-500">
                  <span>
                    <i className="fa-regular fa-clock mr-1"></i>
                    {course.duration}
                  </span>

                  <span>•</span>

                  <span>{course.lessons} Lessons</span>
                </div>

                <a
                  href={`/courses/${course.slug}`}
                  className="inline-block mt-5 text-sky-500 font-semibold hover:text-blue-600 transition"
                >
                  View Course
                  <i className="fa-solid fa-arrow-right ml-2"></i>
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Courses