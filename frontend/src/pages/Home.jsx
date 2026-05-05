import HeroSection from '../components/home/HeroSection'
import NewsTicker from '../components/home/NewsTicker'
import ExpertiseSection from '../components/home/ExpertiseSection'
import IntroVideo from '../components/home/IntroVideo'

const Home = () => {
  return (
    <main>
      <HeroSection />
      <NewsTicker />
      <ExpertiseSection />
      <IntroVideo />
    </main>
  )
}

export default Home