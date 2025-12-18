'use client';

import { useState } from 'react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="fixed z-99 w-full bg-[#FAFAFA] flex justify-between items-center h-20 px-6 lg:px-0 lg:justify-around">
        {/* Logo */}
        <span className="uppercase font-bold text-xl">ValeBytes</span>

        {/* Menu Desktop */}
        <nav className="hidden lg:block">
          <ul className="flex gap-8 font-medium">
            <li className="cursor-pointer border-b-2 border-transparent transition-all duration-300 hover:border-[#3A5DFF]">
              Início
            </li>
            <li className="cursor-pointer border-b-2 border-transparent transition-all duration-300 hover:border-[#3A5DFF]">
              Portfólio
            </li>
            <li className="cursor-pointer border-b-2 border-transparent transition-all duration-300 hover:border-[#3A5DFF]">
              Diferenciais
            </li>
            <li className="cursor-pointer border-b-2 border-transparent transition-all duration-300 hover:border-[#3A5DFF]">
              Como funciona
            </li>
          </ul>
        </nav>

        {/* Botão Desktop */}
        <button className="hidden lg:block bg-[#3A5DFF] text-[#FAFAFA] cursor-pointer p-2 rounded-lg transition-all duration-300 hover:bg-[#3a5effe1]">
          Solicitar orçamento
        </button>

        {/* Menu Hamburguer Mobile */}
        <button
          className="lg:hidden flex flex-col justify-center items-center w-6 h-6 cursor-pointer"
          onClick={toggleMenu}
        >
          <span
            className={`bg-black h-0.5 w-6 rounded-full transition-all duration-300 ${
              isMenuOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          ></span>
          <span
            className={`bg-black h-0.5 w-6 rounded-full my-1.5 transition-all duration-300 ${
              isMenuOpen ? 'opacity-0' : ''
            }`}
          ></span>
          <span
            className={`bg-black h-0.5 w-6 rounded-full transition-all duration-300 ${
              isMenuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          ></span>
        </button>
      </header>

      {/* Menu Mobile */}
      <div
        className={`lg:hidden fixed pb-8 top-20 left-0 w-full bg-white shadow-lg transition-all duration-300 z-50 ${
          isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <nav className="p-6">
          <ul className="flex flex-col gap-6 font-medium">
            <li
              className="cursor-pointer py-2 border-b border-gray-100 transition-all duration-300 hover:text-[#3A5DFF] hover:border-[#3A5DFF]"
              onClick={closeMenu}
            >
              Início
            </li>
            <li
              className="cursor-pointer py-2 border-b border-gray-100 transition-all duration-300 hover:text-[#3A5DFF] hover:border-[#3A5DFF]"
              onClick={closeMenu}
            >
              Portfólio
            </li>
            <li
              className="cursor-pointer py-2 border-b border-gray-100 transition-all duration-300 hover:text-[#3A5DFF] hover:border-[#3A5DFF]"
              onClick={closeMenu}
            >
              Diferenciais
            </li>
            <li
              className="cursor-pointer py-2 border-b border-gray-100 transition-all duration-300 hover:text-[#3A5DFF] hover:border-[#3A5DFF]"
              onClick={closeMenu}
            >
              Como funciona
            </li>
          </ul>
        </nav>
        {/* Botão Mobile */}
        <button
          className="ml-6 bg-[#3A5DFF] text-[#FAFAFA] cursor-pointer p-3 rounded-lg transition-all duration-300 hover:bg-[#3a5effe1]"
          onClick={closeMenu}
        >
          Solicitar orçamento
        </button>
      </div>

      {/* Overlay */}
      {isMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 top-20 bg-black/40 backdrop-blur-xs"
          onClick={closeMenu}
        ></div>
      )}
    </>
  );
}
