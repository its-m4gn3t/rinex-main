import React, { useState } from 'react';
import { motion } from 'framer-motion';

import image from '../assets/image/img10.jpg'; 
import img1 from '../assets/image/img1.jpg';
import img2 from '../assets/image/img2.jpg';
import img3 from '../assets/image/img3.jpg';    
import img4 from '../assets/image/img4.jpg';
import img5 from '../assets/image/img5.jpg';
import img6 from '../assets/image/img6.jpg';
import img7 from '../assets/image/img7.jpg';
import img8 from '../assets/image/img8.jpg';    
import img9 from '../assets/image/img9.jpg';
import img10 from '../assets/image/img10.jpg';

function Gallerypage() {
  const images = [
    { title: "Ring In Hand - Angle 1", src: img1 },
    { title: "Ring In Hand - Angle 2", src: img2 },
    { title: "Closeup Side View", src: img3 },
    { title: "Wearing During Workout", src: img4 },
    { title: "Casual Lifestyle Shot", src: img5 },
    { title: "Tech Focused Shot", src: img6 },
    { title: "Ring In Hand - Angle 3", src: img7 },
    { title: "Ring In Hand - Angle 4", src: img8 },
    { title: "Ring In Hand - Angle 5", src: img9 },
    { title: "Ring In Hand - Angle 6", src: img10 },
  ];

  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative h-[70vh] flex items-center justify-center text-white text-center px-6 overflow-hidden"
        style={{
          backgroundImage: `url(${image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="absolute inset-0 bg-black/60 z-0" />
        <motion.div
          className="relative z-10 max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Gallery</h1>
          <p className="text-lg text-gray-200">
            Explore visuals of our products, features, and how they blend into your lifestyle.
          </p>
        </motion.div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20 bg-white">
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
    {images.map((img, index) => (
      <div
        key={index}
        className="relative group rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
        onClick={() => setSelectedImage(img)}
      >
        {/* Portrait Image with fade animation */}
        <motion.img
          src={img.src}
          alt={img.title}
          className="w-full h-[420px] object-cover object-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          viewport={{ once: true }}
        />

        {/* Glass Hover Overlay */}
        <div className="absolute inset-0 bg-black/30 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="text-white text-center px-4">
            <h3 className="text-xl font-semibold">{img.title}</h3>
          </div>
        </div>
      </div>
    ))}
  </div>
</section>


      {/* Fullscreen Modal */}
   {selectedImage && (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    viewport={{ once: true }}
    className="fixed inset-0  bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"
  >
    <motion.div
      initial={{ scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.85, opacity: 0 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      viewport={{ once: true }}
      className="relative w-fit border"
    >
      <button
        onClick={() => setSelectedImage(null)}
        className="absolute text-right  rounded-full py-1 bg-white px-3 shadow-2xl text-[#023048] text-3xl font-bold z-10 cursor-pointer"
      >
        &times;
      </button>

      <img
        src={selectedImage.src}  
        className="w-full max-h-[80vh] object-contain rounded-lg shadow-lg"
      />

    
    </motion.div>
  </motion.div>
)}

    </>
  );
}

export default Gallerypage;
