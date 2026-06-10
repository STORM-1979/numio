import Navbar from "./_components/Navbar";
import Hero from "./_components/Hero";
import Brands from "./_components/Brands";
import About from "./_components/About";
import KeyValues from "./_components/KeyValues";
import CoreFeatures from "./_components/CoreFeatures";
import Stats from "./_components/Stats";
import Testimonials from "./_components/Testimonials";
import Banner from "./_components/Banner";
import Footer from "./_components/Footer";
import ScrollFx from "./_components/ScrollFx";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Brands />
        <About />
        <KeyValues />
        <CoreFeatures />
        <Stats />
        <Testimonials />
        <Banner />
      </main>
      <Footer />
      <ScrollFx />
    </>
  );
}
