import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);


  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  return (
    <nav className="bg-black text-white px-6 md:px-16 lg:px-24 z-50 fixed top-0 left-0 w-full">
      <div className="container py-3 flex justify-between items-center">

        <div className="text-2xl font-bold">Chami</div>


        <div className="hidden md:flex space-x-6">
          <a href="#home" className="hover:text-gray-400">Home</a>
          <a href="#about" className="hover:text-gray-400">About Me</a>
          <a href="#services" className="hover:text-gray-400">Services</a>
          <a href="#projects" className="hover:text-gray-400">Projects</a>
          <a href="#contact" className="hover:text-gray-400">Contact</a>
        </div>


       <a
  href="mailto:chaminarasinghe@gmail.com"
  className="hidden md:inline bg-gradient-to-r from-green-400 to-blue-500 text-white transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full"
>
  Connect Me
</a>



        <div className="md:hidden">
          <Menu
            className="w-7 h-7 cursor-pointer"
            onClick={() => setIsOpen(true)}
          />
        </div>
      </div>


      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          onClick={() => setIsOpen(false)}
        ></div>
      )}


      <div
        className={`fixed top-0 right-0 h-screen w-3/4 bg-black text-white transform transition-transform duration-300 z-50 ${isOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >

        <div className="flex justify-end p-4">
          <X
            className="w-7 h-7 cursor-pointer"
            onClick={() => setIsOpen(false)}
          />
        </div>


        <div className="flex flex-col items-center space-y-6 mt-10">
          <a href="#home" className="text-xl hover:text-gray-400" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#about" className="text-xl hover:text-gray-400" onClick={() => setIsOpen(false)}>About Me</a>
          <a href="#services" className="text-xl hover:text-gray-400" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#projects" className="text-xl hover:text-gray-400" onClick={() => setIsOpen(false)}>Projects</a>
          <a href="#contact" className="text-xl hover:text-gray-400" onClick={() => setIsOpen(false)}>Contact</a>


        <a
  href="mailto:chaminarasinghe@gmail.com"
  className="bg-gradient-to-r from-green-400 to-blue-500 text-white transform transition-transform duration-300 hover:scale-105 px-6 py-3 rounded-full"
>
  Connect Me
</a>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
