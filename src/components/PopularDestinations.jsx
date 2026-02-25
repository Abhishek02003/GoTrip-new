const PopularDestinations = () => {
  const destinations = [
    {
      id: 1,
      name: 'Kashi, Varanasi',
      description: 'The City of Light awaits with its iconic landmarks and holy atmosphere.',
      image: 'https://madhutourism.com/wp-content/uploads/2022/02/kashi-1024x576.jpg.webp',
    },
    {
      id: 2,
      name: 'Hyderabad, India',
      description: 'Experience the perfect blend of traditional culture and modern innovation.',
      image: 'https://static2.tripoto.com/media/filter/tst/img/394420/TripDocument/1496126239_charminar_ili_45_img_4.jpg.webp',
    },
    {
      id: 3,
      name: 'Varkala, Kerala',
      description: 'Stunning sunsets and breathtaking views over the Arabian Sea.',
      image: 'https://www.karthitravels.com/images/destinations/varkala.jpg',
    },
    {
      id: 4,
      name: 'Goa, India',
      description: 'Tropical paradise with beautiful beaches and rich cultural heritage.',
      image: 'https://assets.cntraveller.in/photos/67f6324c24bc54d15bbde012/master/w_1024%2Cc_limit/GettyImages-1263341271.jpg',
    },
  ]

  return (
    <div className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Popular Destinations
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the world's most beautiful places and start planning your next adventure
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {destinations.map((destination) => (
            <div
              key={destination.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
                  {destination.name}
                </h3>
                <p className="text-gray-600 text-sm md:text-base">
                  {destination.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PopularDestinations
