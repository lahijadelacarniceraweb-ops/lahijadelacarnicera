"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  MapPin,
  Clock3,
  Navigation,
  ChevronRight,
  Heart,
} from "lucide-react";

export default function Footer() {
  return (
    <footer
      id="contacto"
      className="relative overflow-hidden border-t border-zinc-800 bg-[#050505]"
    >

      {/* Fondo */}

      <div className="absolute inset-0">

        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-red-700/10 blur-[180px]" />

        <div className="absolute left-20 bottom-20 h-72 w-72 rounded-full bg-orange-500/5 blur-[150px]" />

        <div className="absolute right-0 top-32 h-80 w-80 rounded-full bg-red-600/5 blur-[180px]" />

      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-6 py-24">

        {/* Logo */}

        <motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  className="flex w-full flex-col items-center text-center"
>

          <Image
            src="/logo.png"
            alt="La Hija de la Carnicera"
            width={260}
            height={260}
            className="mx-auto drop-shadow-[0_0_40px_rgba(185,28,28,.45)]"
          />

          <h2 className="mt-8 text-4xl font-black uppercase text-white md:text-6xl">
            La Hija de la Carnicera
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            Smash Burgers elaboradas al momento con carne premium,
            ingredientes frescos y mucho carácter.
          </p>

        </motion.div>

        {/* Tarjetas */}

        <div className="mt-20 grid w-full gap-8 md:grid-cols-3">

          <motion.div
            whileHover={{ y: -6 }}
            
            className="rounded-3xl border border-zinc-800 bg-gradient-to-b from-zinc-900 to-black p-8 text-center transition hover:border-red-700"

          >

            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-red-700 to-orange-500">

              <MapPin
                size={30}
                className="text-white"
              />

            </div>

            <h3 className="text-xl font-black uppercase text-white">
              Dirección
            </h3>

            <p className="mt-4 leading-8 text-zinc-400">
              Avenida Neptuno 12
              <br />
              Playa de Daimús
            </p>

          </motion.div>

          <motion.div
            whileHover={{ y: -6 }}
            className="rounded-3xl border border-zinc-800 bg-gradient-to-b from-zinc-900 to-black p-8 text-center transition hover:border-red-700"
          >

<div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-red-700 to-orange-500">
              <Clock3
                size={30}
                className="text-white"
              />

            </div>

            <h3 className="text-xl font-black uppercase text-white">
              Horario
            </h3>

            <p className="mt-4 leading-8 text-zinc-400">
              Todos los días
              <br />
              20:00 · 00:00
            </p>

          </motion.div>

          <motion.div
            whileHover={{ y: -6 }}
            className="rounded-3xl border border-zinc-800 bg-gradient-to-b from-zinc-900 to-black p-8 text-center transition hover:border-red-700"
          >

            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-red-700 to-orange-500">

             
              
            </div>

            <h3 className="text-xl font-black uppercase text-white">
              Instagram
            </h3>

            <a
              href="https://instagram.com/lahijadelacarnicera"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-zinc-400 transition hover:text-orange-400"
            >
              @lahijadelacarnicera

              <ChevronRight size={18} />

            </a>

          </motion.div>

        </div>
                {/* Botones */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 flex flex-col items-center justify-center gap-5 sm:flex-row"
        >

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            href="https://share.google/yW1fm55wFxVsR8OYe"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-700 to-orange-500 px-10 py-5 text-lg font-bold text-white shadow-[0_0_40px_rgba(185,28,28,.45)] transition"
          >

            <Navigation size={22} />

            Cómo llegar

          </motion.a>

        </motion.div>

        {/* Navegación */}

        <div className="mt-20 flex flex-wrap justify-center gap-10 text-sm font-bold uppercase tracking-[0.25em] text-zinc-500">

          <a
            href="#"
            className="transition hover:text-orange-500"
          >
            Inicio
          </a>

          <a
            href="#carta"
            className="transition hover:text-orange-500"
          >
            Carta
          </a>

          <a
            href="#ubicacion"
            className="transition hover:text-orange-500"
          >
            Ubicación
          </a>

          <a
            href="#contacto"
            className="transition hover:text-orange-500"
          >
            Contacto
          </a>

        </div>

        {/* Línea */}

        <div className="mt-20 h-px w-full bg-gradient-to-r from-transparent via-zinc-700 to-transparent" />

        {/* Copyright */}

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-center md:flex-row">

          <p className="text-sm text-zinc-600">
            © {new Date().getFullYear()} La Hija de la Carnicera · Todos los derechos reservados.
          </p>

          <div className="flex items-center gap-2 text-sm text-zinc-600">

            Hecho con

            <Heart
              size={15}
              className="fill-red-600 text-red-600"
            />

            en Daimús

          </div>

        </div>

      </div>

    </footer>
  );
}