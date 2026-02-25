import React from 'react'
import Navbar from './Navbar'

const About = () => {
  return (
    <div>
      <Navbar />
      {/* About Section */}
<section className="max-w-6xl mx-auto px-6 py-30">
  {/* Heading */}
  <div className="text-center max-w-3xl mx-auto mb-16"> 
    <h3 className="text-4xl font-bold mb-4">
      About <span className="text-secondary">Go<span className="text-primary">Trip</span></span>
    </h3>
    <p className="text-gray-600 leading-relaxed">
      GoTrip is a modern tour and travel platform crafted for travelers who
      value simplicity, clarity, and unforgettable experiences. We believe
      planning a trip should feel just as exciting as the journey itself.
    </p>
  </div>    

  {/* Main Content */}
  <div className="grid md:grid-cols-2 gap-14 items-center mb-24">
    {/* Left Text */}
    <div>
      <h4 className="text-2xl font-semibold mb-4">
        Travel Planning, Re-imagined
      </h4>

      <p className="text-gray-600 mb-4 leading-relaxed">
        At GoTrip, we remove the complexity from travel planning. Instead of
        juggling multiple websites, endless tabs, and confusing options, we
        provide a single platform where travelers can explore destinations,
        choose travel dates, and build personalized trip plans with ease.
      </p>

      <p className="text-gray-600 mb-4 leading-relaxed">
        Our platform is designed with a strong focus on user experience —
        clean layouts, smooth interactions, and visually rich destination
        previews that inspire confidence and excitement.
      </p>

      <p className="text-gray-600 leading-relaxed">
        Whether you're a solo traveler, a couple, or a group of friends, GoTrip
        adapts to your travel style and helps you discover the best routes,
        stays, and experiences for your journey.
      </p>
    </div>

    {/* Right Stats Card */}
    <div className="relative">
      <div className="absolute -top-6 -left-6 h-full w-full rounded-2xl bg-linear-to-br from-primary to-secondary opacity-20"></div>
      <div className="relative bg-white shadow-xl rounded-2xl p-10">
        <div className="grid grid-cols-2 gap-8 text-center">
          <div>
            <h4 className="text-3xl font-bold text-primary">500+</h4>
            <p className="text-gray-500 text-sm">Curated Destinations</p>
          </div>
          <div>
            <h4 className="text-3xl font-bold text-primary">10k+</h4>
            <p className="text-gray-500 text-sm">Trusted Travelers</p>
          </div>
          <div>
            <h4 className="text-3xl font-bold text-primary">98%</h4>
            <p className="text-gray-500 text-sm">Positive Reviews</p>
          </div>
          <div>
            <h4 className="text-3xl font-bold text-primary">24/7</h4>
            <p className="text-gray-500 text-sm">Customer Support</p>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/* Why Choose GoTrip */}
  <div className="mb-24">
    <h4 className="text-3xl font-bold text-center mb-12">
      Why Choose <span className="text-secondary">Go<span className="text-primary">Trip</span></span>
    </h4>

    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
      {[
        {
          title: "Smart Trip Planning",
          desc: "Plan trips based on your available time, travel dates, and destination preferences with intelligent suggestions.",
        },
        {
          title: "Beautiful Destinations",
          desc: "Explore visually rich destination cards that help you decide faster and travel better.",
        },
        {
          title: "Simple & Secure",
          desc: "Enjoy a smooth, secure booking experience built with modern web technologies.",
        },
        {
          title: "Personalized Experiences",
          desc: "Every traveler is different — GoTrip adapts to your travel goals and style.",
        },
        {
          title: "Modern Interface",
          desc: "Minimal design, orange-accented branding, and distraction-free navigation.",
        },
        {
          title: "Trusted Platform",
          desc: "Thousands of travelers trust GoTrip for reliable and stress-free travel planning.",
        },
      ].map((item) => (
        <div
          key={item.title}
          className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition"
        >
          <h5 className="text-lg font-semibold mb-2 text-primary">
            {item.title}
          </h5>
          <p className="text-gray-600 text-sm leading-relaxed">
            {item.desc}
          </p>
        </div>
      ))}
    </div>
  </div>

  {/* Mission */}
  <div className="text-center max-w-4xl mx-auto">
    <h4 className="text-3xl font-bold mb-4">
      Our <span className="text-primary">Mission</span>
    </h4>
    <p className="text-gray-600 leading-relaxed">
      Our mission is to empower travelers with a seamless digital experience
      that transforms travel planning into an enjoyable journey. GoTrip aims
      to become a trusted travel companion by combining thoughtful design,
      smart technology, and inspiring destinations — all in one place.
    </p>
  </div>
</section>
    </div>
  )
}

export default About
