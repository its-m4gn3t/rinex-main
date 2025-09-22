import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiMinus } from "react-icons/fi";
import { faqs } from "../constants/Constants";
import ring1 from '../assets/image/img6.jpg';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(index === openIndex ? null : index);
  };

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-[#F3F3F7] via-white to-[#E5EAF5] py-24 px-6 lg:px-20"
      id="faq"
    >
      {/* Title Centered on Top */}
      <div className="text-center mb-16">
        <motion.h2
          className="text-4xl font-bold text-gray-800 mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{once:true}}
        >
          Anything You Want to Know?
        </motion.h2>
        <motion.p
          className="text-gray-600 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{once:true}}
        >
          We’ve compiled the most common questions about Rinex Smart Rings to help you make a confident, informed decision.
        </motion.p>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{once:true}}
          className="space-y-6"
        >
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={i}
                className={`bg-white rounded-xl border border-gray-200 transition hover:shadow-lg overflow-hidden`}
              >
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex items-center justify-between p-5 text-left group"
                >
                  <h3 className="text-base font-semibold text-gray-800 group-hover:text-blue-600 transition">
                    {faq.question}
                  </h3>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-xl text-blue-600"
                  >
                    {isOpen ? <FiMinus /> : <FiPlus />}
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      viewport={{once:true}}
                      className="px-5 pb-5 text-sm text-gray-600"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Decorative Content / Illustration */}
      
   <motion.div
      className="hidden lg:flex items-center justify-center"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
    >
      <img
        src={ring1}
        alt="Smart Ring"
        className="w-[350px] h-[350px] object-cover rounded-xl shadow-xl"
      />
    </motion.div>
      </div>
    </section>
  );
}
