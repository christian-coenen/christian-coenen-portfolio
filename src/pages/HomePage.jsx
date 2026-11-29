import PortfolioLayout from '../components/layout/PortfolioLayout'
import HeroSection from '../components/page-sections/home/HeroSection'
import AboutSection from '../components/page-sections/home/AboutSection'

const HomePage = () => {
    return (
        <PortfolioLayout>
            <HeroSection />
            <AboutSection />
        </PortfolioLayout>
    )
}

export default HomePage
