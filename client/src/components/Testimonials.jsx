import React from 'react';
import { testimonials } from '../constants/Constants';
import { motion } from 'framer-motion';

function Testimonials() {
  return (
    <section className=" py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4 text-[#3D539F]">What Our Users Say</h2>
        <p className="mb-12 text-lg text-[#636363]">
          Real feedback from people who trust and love our smart ring.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true, amount: 0.3 }}
              className="backdrop-blur-md bg-white/70 p-6 rounded-2xl shadow-md border border-blue-100 hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <p className="text-gray-700 italic mb-4 leading-relaxed">“{testimonial.quote}”</p>
              <div className="text-lg font-semibold text-[#3D539F]">{testimonial.name}</div>
              <div className="text-sm text-gray-500">{testimonial.role}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
