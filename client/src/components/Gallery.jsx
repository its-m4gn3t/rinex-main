import React from 'react';
import { motion } from 'framer-motion';
import img1 from '../assets/image/img1.jpg';
import img2 from '../assets/image/img2.jpg';
import img3 from '../assets/image/img3.jpg';
import img4 from '../assets/image/img4.jpg';
import img5 from '../assets/image/img5.jpg';
import img6 from '../assets/image/img6.jpg';
import img7 from '../assets/image/img7.jpg';
import img8 from '../assets/image/about-img.jpg'
import Button from './Button';
import { useNavigate } from 'react-router-dom';

const galleryImages = [img1, img2, img3, img4, img5, img6, img7, img8 ];

export default function Gallery() {
  const navigate = useNavigate();
  const handleViewMore = () => {
    navigate('/gallery');
  };
  return (
    <section className="py-24 px-4 ">
      <div className="px-20 mx-auto">
        {/* Heading */}
        <motion.h2
          className="text-4xl font-bold text-center text-[#3D539F]  mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Smart Ring Gallery
        </motion.h2>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-3 gap-8">
          {/* Left Large Image - spans 2 rows */}
          <motion.div
            className="sm:row-span-2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <img
              src={galleryImages[0]}
              alt="Gallery 1"
              className="w-full h-[600px] object-cover rounded-xl shadow-lg hover:scale-105 transition duration-500 ease-in-out"
            />
          </motion.div>

          {/* Right Images in a grid */}
          {galleryImages.slice(1).map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
            >
              <img
                src={img}
                alt={`Gallery ${i + 2}`}
                className="w-full h-[290px] object-cover rounded-xl shadow-lg hover:scale-105 transition duration-500 ease-in-out"
              />
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className='mt-12 text-center'
        >
          <Button children="View More →" onClick={handleViewMore} />
        </motion.div>
       
      </div>
    </section>
  );
}
