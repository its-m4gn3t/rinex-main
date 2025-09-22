import React from "react";
import { motion } from 'framer-motion';

import { useNavigate } from 'react-router-dom';
import bgImage from '../assets/image/img3.jpg';
import Button from './Button'; // ✅ import reusable Button
import { features } from '../constants/Constants'; // ✅ import features from constants



export default function Features() {
  const navigate = useNavigate();

  return (
    <section
      className="relative min-h-[80vh] py-32 px-6 lg:px-24 text-center overflow-hidden text-white"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundAttachment: 'fixed',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay and Lighting Effects */}
      <div className="absolute inset-0 bg-black/10 z-0" />
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[500px] h-[500px] bg-gradient-to-tr opacity-10 blur-[160px] rounded-full z-0" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold mb-16  text-[#3D539F] "
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Why Choose Rinex Smart Ring?
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
        >
          {features.map((item, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl bg-white/80 backdrop-blur-lg shadow-2xl hover:scale-[1.03] transition duration-300 text-[#101828]"
            >
              <div className="w-16 h-16 text-[#4B32C3] mx-auto flex items-center justify-center text-3xl bg-white/90 rounded-full mb-6 border shadow-inner">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2 text-[#1A1A1A]">{item.title}</h3>
              <p className="text-sm text-[#636363]">{item.desc}</p>
            </div>
          ))}
        </motion.div>

        {/* Use Reusable Button */}
        <Button onClick={() => navigate('/why')} className="mt-8" children="Learn More About Rinex →"/>
      </div>
    </section>
  );
}
