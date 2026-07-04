"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex justify-center pt-5">
        <nav
          className={`w-[95%] max-w-7xl rounded-full border px-8 py-4 transition-all duration-500 ${
            scrolled
              ? "border-white/10 bg-black/80 shadow-2xl backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <div className="flex items-center justify-between">

            {/* Logo */}

            <a href="#" className="flex items-center gap-4">

              <Image
                src="/logo.png"
                alt="La Hija de la Carnicera"
                width={55}
                height={55}
                className="object-contain"
              />

              <div className="hidden sm:block">

                <h2 className="text-lg font-black uppercase text-white">
                  LA HIJA DE LA CARNICERA
                </h2>

                <p className="text-xs tracking-[0.35em] text-red-500">
                  FOOD TRUCK
                </p>

              </div>

            </a>

            {/* Desktop */}

<div className="hidden items-center gap-10 font-semibold uppercase md:flex">

  {[
    ["Carta", "#carta"],
    ["Ubicación", "#ubicacion"],
    ["Contacto", "#contacto"],
  ].map(([name, href]) => (
    <a
      key={name}
      href={href}
      className="group relative transition duration-300 hover:text-orange-500"
    >
      {name}

      <span className="absolute -bottom-2 left-0 h-[2px] w-0 rounded-full bg-orange-500 transition-all duration-300 group-hover:w-full" />
    </a>
  ))}

</div>

<a
  href="https://share.google/yW1fm55wFxVsR8OYe"
  target="_blank"
  rel="noopener noreferrer"
  className="hidden shrink-0 rounded-full bg-gradient-to-r from-red-700 to-orange-500 px-6 py-3 font-bold text-white transition duration-300 hover:scale-105 md:inline-flex"
>
  Cómo llegar
</a>

{/* Mobile */}

            <button
              onClick={() => setOpen(!open)}
              className="text-white md:hidden"
            >
              {open ? <X size={30} /> : <Menu size={30} />}
            </button>

          </div>
        </nav>
      </header>

      <AnimatePresence>

        {open && (

          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.25 }}
            className="fixed left-4 right-4 top-24 z-40 rounded-3xl border border-zinc-800 bg-[#111111]/95 p-8 shadow-2xl backdrop-blur-xl md:hidden"
          >

            <div className="flex flex-col gap-6 text-center text-xl font-bold uppercase">

              <a
                href="#carta"
                onClick={() => setOpen(false)}
                className="transition hover:text-orange-500"
              >
                Carta
              </a>

              <a
                href="#ubicacion"
                onClick={() => setOpen(false)}
                className="transition hover:text-orange-500"
              >
                Ubicación
              </a>

              <a
                href="#contacto"
                onClick={() => setOpen(false)}
                className="transition hover:text-orange-500"
              >
                Contacto
              </a>

              <a
                href="https://instagram.com/lahijadelacarnicera"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="rounded-full bg-gradient-to-r from-red-700 to-orange-500 py-4 font-bold transition hover:scale-105"
              >
                Instagram
              </a>

            </div>

          </motion.div>

        )}

      </AnimatePresence>
    </>
  );
}