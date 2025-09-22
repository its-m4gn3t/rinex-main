import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FaUserCircle } from "react-icons/fa";
import { NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Why Smart Ring', path: '/why' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Shop', path: '/shop' },
    {name:<FaUserCircle className='text-2xl text-[#]'/>, path: '/login'}
  ];

  return (
    <nav className="shadow-lg fixed w-screen top-0 z-50 bg-white">
  <div className="w-full flex flex-col items-center px-5 lg:px-20 ">
    <div className="flex justify-between h-16 items-center w-full ">
      {/* Logo */}
      <div
        className="text-2xl font-bold tracking-wide cursor-pointer text-[#023048]"
        onClick={() => navigate('/')}
      >
        Rinex
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex space-x-7 justify-between items-center ">
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>
              `hover:text-[#023048] transition duration-300 ${
                isActive ? 'font-semibold text-[#637383]' : ''
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="text-gray-700 focus:outline-none"
          initial={false}
          animate={{ rotate: isOpen ? 90 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {isOpen ? (
              <motion.div
                key="x"
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.2 }}
              >
                <X size={24} />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ opacity: 0, rotate: 90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: -90 }}
                transition={{ duration: 0.2 }}
              >
                <Menu size={24} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  </div>

  {/* Mobile Dropdown */}
  <AnimatePresence>
    {isOpen && (
      <motion.div
        key="dropdown"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        className="md:hidden bg-white px-5 pt-4 pb-6 shadow-md space-y-4"
      >
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>
              `block text-gray-700 hover:text-blue-600 transition duration-300 ${
                isActive ? 'font-semibold text-blue-600' : ''
              }`
            }
            onClick={() => setIsOpen(false)}
          >
            {link.name}
          </NavLink>
        ))}
      </motion.div>
    )}
  </AnimatePresence>
</nav>

  );
}

export default Navbar;
