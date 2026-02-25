import Navbar from './Navbar'
import HeroSlider from './HeroSlider'
import TripForm from './TripForm'
import PopularDestinations from './PopularDestinations'
import Footer from './Footer'

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSlider />
      <TripForm />
      <PopularDestinations />
      <Footer />
    </div>
  )
}

export default Home
