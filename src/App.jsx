import "./App.css";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import CompanyLogo from "./components/CompanyLogo.jsx";
import PurposeSection from "./components/PurposeSection.jsx";
import FeaturesSection from "./components/FeaturesSection.jsx";
import ShceduleSection from "./components/ShceduleSection.jsx";
import MonitorSection from "./components/MonitorSection.jsx";
import PricingSection from "./components/PricingSection.jsx";
import ServicesSection from "./components/ServicesSection.jsx";
import TestimonialSection from "./components/TestimonialSection.jsx";
import NewsletterSection from "./components/NewsletterSection.jsx";
import Footer from "./components/Footer.jsx";

function App() {
    return (
        <main className='relative min-h-screen overflow-x-hidden'>
            <div className='absolute -top-28 -left-28 w-[500px] h-[500px] bg-gradient-to-tr from-indigo-5000/20 to-pink-500/20 rounded-full blur-[80px] -z-10'></div>
            <div className='overflow-hidden '>
                <Navbar />
                <Hero />
                <CompanyLogo />
                <PurposeSection />
                <FeaturesSection />
                <ShceduleSection />
                <MonitorSection />
                <PricingSection />
                <ServicesSection />
                <TestimonialSection />
                <NewsletterSection />
                <Footer />
            </div>
        </main>
    );
}

export default App;
