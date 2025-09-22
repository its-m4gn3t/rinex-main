import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import heroimg from '../assets/image/hero-img1.jpg';
// import ringImg from '../assets/image/about-img.jpg'; 

import { useNavigate } from 'react-router-dom';

function Hero() {
  const navigate = useNavigate();

  const handleShopNow = () => {
    navigate('/shop');
  };

  return (
    <section className="relative min-h-screen  flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroimg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="absolute inset-0 bg-white/0 z-0 lg:bg-white/10 overflow-hidden" />
      </div>

      {/* Hero Content */}
     <div className="relative z-10 w-full mx-auto  lg:px-20 flex flex-col lg:flex-row items-center justify-between gap-8">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center lg:text-left max-w-xl  "
        >
          <motion.h1
            className="text-4xl md:text-6xl lg:text-[90px] text-[#636363] font-light leading-tight"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
          >
            <span className="text-[#3D539F]">Smart Ring</span> for the Future
          </motion.h1>

          <motion.p
            className="mt-4 lg:text-lg text-sm text-[#636363]  mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Your health, stress, sleep, and performance—tracked silently on your finger.
          </motion.p>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Button onClick={handleShopNow}>Shop Now</Button>
          </motion.div>
        </motion.div>

       
{/* <motion.div
  initial={{ opacity: 0, scale: 0.8 }}
  whileInView={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.8, delay: 0.3 }}
  viewport={{ once: true }}
  className="hidden lg:block w-72 h-72 md:w-90 md:h-130 rounded-full shadow-xl border-14 border-white overflow-hidden"
>
  <img
    src={ringImg}
    alt="Smart Ring"
    className="w-full h-full object-cover"
  />
</motion.div> */}

      </div>
    </section>
  );
}

export default Hero;
