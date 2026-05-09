import Navbar from '../components/Navbar';
import StickyBar from '../components/StickyBar';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Gallery from '../components/sections/Gallery';
import BeforeAfter from '../components/sections/BeforeAfter';
import Services from '../components/sections/Services';
import ComboDeals from '../components/sections/ComboDeals';
import Booking from '../components/sections/Booking';
import Testimonials from '../components/sections/Testimonials';
import Loyalty from '../components/sections/Loyalty';
import Location from '../components/sections/Location';
import FAQ from '../components/sections/FAQ';
import Footer from '../components/sections/Footer';

const Index = () => (
  <>
    <Navbar />
    <Hero />
    <About />
    <Gallery />
    <BeforeAfter />
    <Services />
    <ComboDeals />
    <Booking />
    <Testimonials />
    <Loyalty />
    <Location />
    <FAQ />
    <Footer />
    <StickyBar />
  </>
);

export default Index;
