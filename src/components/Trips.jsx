import React from 'react'
import Navbar from './Navbar'
import { NavLink, useNavigate } from 'react-router-dom';

const trips = [
  {
    id: 1,
    title: "Manali Escape",
    destination: "Manali",
    duration: "5 Days / 4 Nights",
    price: "₹18,999",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0BgYGiKtsck2OqtYRLoEEa8eShhb6TCxd8A&s",
  },
  {
    id: 2,
    title: "Goa Beach Holiday",
    destination: "Goa",
    duration: "4 Days / 3 Nights",
    price: "₹15,499",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  },
  {
    id: 3,
    title: "Jaipur Heritage Tour",
    destination: "Jaipur",
    duration: "3 Days / 2 Nights",
    price: "₹12,999",
    image:
      "https://images.unsplash.com/photo-1599661046289-e31897846e41",
  },
  {
    id: 4,
    title: "Kashmir Paradise",
    destination: "Kashmir",
    duration: "6 Days / 5 Nights",
    price: "₹24,999",
    image:
      "https://lh6.googleusercontent.com/proxy/1DGpVizQf3zH1pgTdNVyUIJPjn-ZhK-cMOxsAjAwIu1A7Djoz6CyYHB-6_1iieuxIqlpftzkMDmZBg55AYcDzyqc",
  },
];

const Trips = () => {
  const navigate = useNavigate();
  return (
    <div>
      <Navbar />

      {/* Header */}
      <section className="relative pt-28 pb-20 text-center text-white">
        <div className="absolute inset-0 bg-linear-to-r from-orange-600 via-orange-500 to-orange-400"></div>
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="relative z-10 px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
            Explore <span className="drop-shadow-lg">Trips</span>
          </h1>
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-white/90">
            Hand-picked trips crafted for comfort, adventure, and unforgettable
            memories.
          </p>
        </div>
      </section>

      {/* Trips Grid */}
      <section className="bg-orange-50">
        <div className="max-w-7xl mx-auto px-3 md:px-5 lg:px-6 py-24">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {trips.map((trip) => (
              <div
                key={trip.id}
                className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={trip.image}
                    alt={trip.title}
                    className="h-full w-full object-cover group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20"></div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">
                    {trip.title}
                  </h3>

                  <p className="text-sm text-gray-600 mb-4">
                    {trip.duration}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-primary font-bold text-lg">
                      {trip.price}
                    </span>
                    <button
                      onClick={() => navigate("/", { state: { destination: trip.destination } })}
                      className="bg-primary hover:bg-secondary transition text-white px-5 py-2 rounded-full text-sm font-semibold"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 text-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-orange-600 via-orange-500 to-orange-400"></div>
        <div className="absolute inset-0 bg-black/25"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">
            Can’t Find the <span className="drop-shadow-lg">Perfect Trip?</span>
          </h2>
          <p className="text-lg md:text-xl text-white/90 mb-10">
            Tell us your destination and travel dates — we’ll plan it for you.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-orange-600 px-10 py-4 rounded-full font-semibold shadow-lg hover:bg-orange-100 transition">
             <NavLink to="/">Customize Trip</NavLink>
            </button>
            <button className="border border-white/60 text-white px-10 py-4 rounded-full font-semibold hover:bg-white/10 transition">
              <NavLink to="/contact">Contact Us</NavLink>
            </button>
          </div>
        </div>
      </section>
    </div>
    
  )
}

export default Trips
