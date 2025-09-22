import React from 'react';
import { motion } from 'framer-motion';

function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="w-16 h-16 border-4 border-[#4B32C3] border-t-transparent rounded-full animate-spin"
      />
    </motion.div>
  );
}

export default Loader;
