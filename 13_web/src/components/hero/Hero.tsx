"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex h-[100dvh] min-h-[900px] items-center justify-center overflow-hidden bg-[#0A0A0A]">

      {/* Fondo */}

      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-700/10 blur-[220px]" />

        <div className="absolute left-20 top-32 h-60 w-60 rounded-full bg-orange-500/10 blur-[160px]" />

        <div className="absolute right-20 bottom-20 h-72 w-72 rounded-full bg-red-900/10 blur-[180px]" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0A0A0A_80%)]" />

        {/* Textura */}

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />

      </div>

      {/* Contenido */}

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-center px-6 text-center">

        {/* Logo */}

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -12, 0],
          }}
          transition={{
            opacity: { duration: 0.8 },
            scale: { duration: 0.8 },
            y: {
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
        >
          <Image
            src="/logo.png"
            alt="La Hija de la Carnicera"
            width={700}
            height={700}
            priority
            className="mx-auto w-[340px] select-none drop-shadow-[0_0_70px_rgba(185,28,28,.55)] md:w-[620px] xl:w-[680px]"
          />
        </motion.div>

        {/* Título */}

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mt-14 text-6xl font-black uppercase tracking-wide text-white md:text-8xl xl:text-9xl"
        >
          DOBLE SMASH
        </motion.h1>

        {/* Subtítulo */}

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-6 bg-gradient-to-r from-orange-300 via-orange-500 to-red-600 bg-clip-text text-3xl font-black uppercase tracking-[0.15em] text-transparent md:text-5xl"
        >
          SABOR QUE ENAMORA
        </motion.h2>

        {/* Texto */}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-10 max-w-3xl text-xl leading-10 text-zinc-300"
        >
          Smash Burgers artesanas elaboradas al momento con carne premium,
          ingredientes frescos y una experiencia gastronómica que recordarás.
        </motion.p>

        {/* Botón */}

        <motion.a
          href="#carta"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="group relative mt-14 overflow-hidden rounded-full bg-gradient-to-r from-red-700 via-red-600 to-orange-500 px-12 py-5 text-xl font-bold text-white shadow-[0_0_50px_rgba(185,28,28,.55)] transition duration-300"
        >
        

          <span className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 blur-md transition-all duration-[2200ms] group-hover:left-[140%]" />
        </motion.a>

        {/* Dirección */}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-8 text-sm uppercase tracking-[0.45em] text-zinc-500"
        >
          Avenida Neptuno 12 · Playa de Daimús
        </motion.p>

      </div>

      {/* Separador */}

      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-red-700/50 to-transparent" />

    </section>
  );
}