import About from '@/components/About';
import Contact from '@/components/Contact';
import Features from '@/components/Features';
import Footer from '@/components/Footer';
import Gallery from '@/components/Gallery';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import News from '@/components/News';
import Programs from '@/components/Programs';
import Testimonials from '@/components/Testimonials';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Features />
        <Programs />
        <Testimonials />
        <Gallery />
        <News />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}