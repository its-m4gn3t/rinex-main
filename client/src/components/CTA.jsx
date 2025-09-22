import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import { motion } from 'framer-motion';
import img from '../assets/image/img7.jpg'

function CTA() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/shop');
  };

  return (
    <section
      className="relative bg-fixed bg-center bg-cover bg-no-repeat py-24 px-4 text-center"
      style={{ backgroundImage: `url(${img})` }}
    >
      <div className="absolute inset-0 bg-black/60 z-0" />
      <div className="relative z-10 max-w-3xl mx-auto px-6 py-12 bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl">
        <motion.h2
          className="text-4xl font-bold text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          Ready to Wear the Future?
        </motion.h2>

        <motion.p
          className="text-white text-lg mt-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          Be the first to experience the next generation of smart rings designed for your health and lifestyle.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <Button onClick={handleClick} children=" Explore the Shop →"/>
          
        </motion.div>
      </div>
    </section>
  );
}

export default CTA;
