import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const HeroSlider = () => {
  // Using Picsum for reliable images (Unsplash often blocks hotlinking)
  const slides = [
    {
      id: 1,
      image: "https://picsum.photos/id/16/1920/1080",
      title: "Plan Your Perfect Trip",
      subtitle: "Discover amazing destinations with GoTrip",
    },
    {
      id: 2,
      image: "https://picsum.photos/id/28/1920/1080",
      title: "Explore the World",
      subtitle: "Your journey to unforgettable experiences starts here",
    },
    {
      id: 3,
      image: "https://picsum.photos/id/29/1920/1080",
      title: "Adventure Awaits",
      subtitle: "Find your next dream destination with us",
    },
  ];

  return (
    <div className="relative h-screen w-full">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        spaceBetween={0}
        slidesPerView={1}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        loop={true}
        className="h-screen! w-full"
        style={{ height: "100vh" }}
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id} className="h-full!">
            <div className="relative w-full h-full min-h-screen">
              <img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover"
                loading="eager"
                fetchPriority="high"
              />
              {/* Dark Overlay - lighter so image shows through */}
              <div
                className="absolute inset-0 z-1"
                style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
              />
              {/* Centered Text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-10">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 md:mb-6 drop-shadow-lg">
                  {slide.title}
                </h1>
                <p className="text-lg md:text-xl lg:text-2xl text-white drop-shadow-md max-w-2xl">
                  {slide.subtitle}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSlider;
