import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import KitchenScan from '../components/KitchenScan';
import Products from '../components/Products';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';
import BookingForm from '../components/BookingForm';
import Categories from '../components/Categories';
import Faq from '../components/Faq';

const Home = () => {
  return (
    <main>
      <Hero />
      <Products />
      <About />
      <WhyChooseUs />
      <Categories />
      <KitchenScan />
      <Testimonials />
      <Services />
      <Faq />
      <BookingForm />
    </main>
  );
};

export default Home;
