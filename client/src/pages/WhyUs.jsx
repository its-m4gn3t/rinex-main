import React from 'react'
import ringImg from '../assets/image/img7.jpg'; // your image here
import { motion } from 'framer-motion'
import FAQ from '../components/FAQ'
import bg from '../assets/image/img8.jpg'; 
import img from '../assets/image/img11.jpg';
import {  steps,leftFeatures, rightFeatures, comparisons} from '../constants/Constants';
function WhyUs() {
  return (
    <>
    {/* why smart watch hero */}
     <section
         className="relative h-[70vh] flex items-center justify-center text-white text-center px-6 overflow-hidden"
         style={{
           backgroundImage: `url(${bg})`,
           backgroundSize: 'cover',
           backgroundPosition: 'center',
           backgroundAttachment: 'fixed', 
         }}
       >
         {/* Dark overlay */}
         <div className="absolute inset-0 bg-[#F3F3F7]/20 z-0" />
   
         {/* Optional glowing light effect */}
         <div className="absolute w-[500px] h-[500px]  blur-[180px] rounded-full top-0 left-1/2 -translate-x-1/2 z-0"></div>
   
         <motion.div
           className="relative z-10 max-w-3xl"
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.7 }}
           viewport={{ once: true }}
         >
           <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-[#3D539F]">
             Why Rinex Smart Ring?
           </h1>
           <p className="text-lg text-white">
             Blending science and elegance — learn what makes Rinex the future of wearable wellness.
           </p>
         </motion.div>
       </section>
      {/* features section */}
       <section className="py-24 px-6 lg:px-20 bg-white text-[#3D539F] overflow-hidden">
      <motion.h2
        className="text-4xl font-bold text-center mb-16"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        Why is the Smart Ring the Future of Digital Wellness?
      </motion.h2>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Left Features */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6,}}
              viewport={{ once: true }}
        className="flex flex-col gap-10 w-full justify-center sm:items-center lg:w-1/3">
          {leftFeatures.map((feature, i) => (
            <div
              key={i}
              className="flex items-start gap-4"
            
              
            >
              <div className="text-2xl text-[#3D539F]">{feature.icon}</div>
              <div>
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Ring Image */}
        <motion.div
          className="w-[280px] sm:w-full md:w-[340px] lg:w-[380px] xl:w-[420px] lg:rounded-full overflow-hidden shadow-xl"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <img src={ringImg} alt="Smart Ring" className="w-full h-full object-cover" />
        </motion.div>

        {/* Right Features */}
        <motion.div 
         initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6,  }}
              viewport={{ once: true }}
        className="flex flex-col gap-10 w-full lg:w-1/3 justify-center sm:items-center ">
          {rightFeatures.map((feature, i) => (
            <div
              key={i}
              className="flex items-start gap-4"
             
            >
              <div className="text-2xl text-[#3D539F]">{feature.icon}</div>
              <div>
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>




    {/* How it works section */}
  <section
  className="py-24 px-6 lg:px-20 text-center   relative overflow-hidden "
  style={{
    backgroundImage: `url(${img})`, // You can reuse your background image
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
  }}
>
  {/* Gray/black overlay for better text visibility */}
  <div className="absolute inset-0 bg-black/40 z-0" />

  <motion.h2
    className="relative z-10 text-4xl font-bold mb-20 text-white"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7 }}
    viewport={{ once: true }}
  >
    How It Works
  </motion.h2>

  <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
    {steps.map((step, index) => (
      <motion.div
        key={index}
        className="h-[300px] backdrop-blur-lg   bg-white/50 rounded-2xl shadow-xl p-6 flex flex-col justify-center items-center text-center "
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: index * 0.2 }}
        viewport={{ once: true }}
      >
        <div className="mb-4 text-3xl text-[#3D539F]">{step.icon}</div>
        <h3 className="text-xl font-semibold mb-2 text-[#3D539F]">{step.title}</h3>
        <p className="text-sm text-white">{step.desc}</p>
      </motion.div>
    ))}
  </div>
</section>

    {/* Comparison Section */}
    <section className="py-24 px-6 lg:px-20 bg-white overflow-hidden">
      <motion.h2
        className="text-4xl font-bold text-center mb-12"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        Smart Ring vs Smartwatch
      </motion.h2>

      <div className="max-w-6xl mx-auto overflow-x-auto">
        <motion.table
          className="w-full text-left border border-gray-200 rounded-lg overflow-hidden text-sm sm:text-base"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="py-4 px-6 border-b border-gray-200">Feature</th>
              <th className="py-4 px-6 border-b border-gray-200 text-blue-600">Smart Ring</th>
              <th className="py-4 px-6 border-b border-gray-200 text-gray-800">Smartwatch</th>
            </tr>
          </thead>
          <tbody>
            {comparisons.map((item, i) => (
              <motion.tr
                key={i}
                className="hover:bg-gray-50 transition"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <td className="py-4 px-6 font-medium text-gray-700 border-b">{item.feature}</td>
                <td className="py-4 px-6 text-gray-600 border-b">{item.ring}</td>
                <td className="py-4 px-6 text-gray-600 border-b">{item.watch}</td>
              </motion.tr>
            ))}
          </tbody>
        </motion.table>
      </div>
    </section>
    <FAQ/>
    </>
  )
}

export default WhyUs