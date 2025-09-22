import React from 'react';
import { motion } from 'framer-motion';
import img1 from '../assets/image/img4.jpg';
import img2 from '../assets/image/img1.jpg';
import img3 from '../assets/image/img6.jpg';
import { Droplet, Clock, Zap, ShieldCheck, Ruler, Weight } from "lucide-react";

function About() {
  return (
    <section className="relative py-24 px-5 lg:px-20  bg-[#F3F3F7]  overflow-hidden ">
      <div className=" grid md:grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">

        {/* 📸 Animated Diagonal Image Layout */}
        <div className="relative flex justify-center items-center">
          {/* Left Image */}
          <motion.img
            src={img1}
            alt="Smart Ring Left"
            className="absolute lg:-left-0 left-10 top-10 w-60 lg:w-62 rounded-xl shadow-xl  z-10"
            initial={{ x: -60, opacity: 0, rotate: -20 }}
            whileInView={{ x: 0, opacity: 1, rotate: -10 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          />

          {/* Center Image */}
          <motion.img
            src={img2}
            alt="Smart Ring Center"
            className="relative z-20 w-70 lg:w-70 rounded-xl shadow-2xl"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          />

          {/* Right Image */}
          <motion.img
            src={img3}
            alt="Smart Ring Right"
            className="absolute lg:-right-0 right-10 top-16 w-60 lg:w-65 rounded-xl shadow-xl  z-10"
            initial={{ x: 60, opacity: 0, rotate: 20 }}
            whileInView={{ x: 0, opacity: 1, rotate: 10 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          />
        </div>

        {/* 🧠 Content + Feature Cards */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2 className=" text-2xl   text-center lg:text-4xl font-extrabold text-[#3D539F] mb-4 ">
            Redefining Health Monitoring with Rinex
          </h2>

          <p className="text-[#636363] text-lg mb-4 text-justify">
            Rinex Smart Ring is more than a wearable — it’s your health companion wrapped in titanium. From sleep and heart rate to stress and activity, it's got your back.
          </p>
          <p className="text-[#636363] text-md mb-6">
            Sleek, durable, waterproof — and synced to your device with real-time insights.
          </p>


          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm mt-8">
            {[
              { icon: <Droplet />, label: 'Waterproof', value: 'IP67 Rated' },
              { icon: <Clock />, label: 'Battery', value: '5–7 Days' },
              { icon: <ShieldCheck />, label: 'Certified', value: 'CE / FCC / ROHS' },
              { icon: <Ruler />, label: 'Size', value: '6–13' },
              { icon: <Zap />, label: 'Material', value: 'Titanium' },
              { icon: <Weight />, label: 'Weight', value: '2.5g' },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-4 rounded-xl backdrop-blur-md bg-white/40 border border-[#E0E0E0] shadow-md"
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <div className="text-[#4B32C3]">{item.icon}</div>
                <div>
                  <strong>{item.label}:</strong> {item.value}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
