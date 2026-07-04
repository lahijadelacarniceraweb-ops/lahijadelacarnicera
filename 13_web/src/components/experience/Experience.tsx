"use client";

import { motion } from "framer-motion";
import {
  Beef,
  Flame,
  Sandwich,
  Truck,
  Star,
  Heart,
} from "lucide-react";

const features = [
  {
    icon: Beef,
    title: "Carne Premium",
    text: "Seleccionamos carne de máxima calidad para conseguir una Smash Burger auténtica, jugosa y llena de sabor.",
  },
  {
    icon: Flame,
    title: "Smash al Momento",
    text: "Cada burger se cocina al instante sobre la plancha para lograr el característico borde crujiente.",
  },
  {
    icon: Sandwich,
    title: "Ingredientes Frescos",
    text: "Pan de patata, quesos seleccionados, verduras frescas y salsas que marcan la diferencia.",
  },
  {
    icon: Truck,
    title: "Food Truck",
    text: "Visítanos en Avenida Neptuno 12, Playa de Daimús. Te esperamos cada noche.",
  },
  {
    icon: Star,
    title: "Calidad Artesanal",
    text: "Todo se prepara al momento, cuidando cada detalle para ofrecer la mejor experiencia.",
  },
  {
    icon: Heart,
    title: "Hecho con Pasión",
    text: "No hacemos comida rápida. Hacemos hamburguesas que merece la pena recordar.",
  },
];

export default function Experience() {
  return (
    <section
  id="experience"
  className="relative overflow-hidden bg-[#070707] px-6 pt-44 pb-32"
>

      {/* Fondo */}

      <div className="absolute inset-0">

        <div className="absolute left-1/2 top-20 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-red-700/10 blur-[180px]" />

        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-5xl font-black uppercase text-white md:text-7xl"
        >
          ¿Por qué elegirnos?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mb-24 mt-8 max-w-3xl text-center text-xl leading-9 text-zinc-400"
        >
          Cada Smash Burger se prepara al momento con ingredientes
          seleccionados, carne premium y una pasión que se nota en cada bocado.
        </motion.p>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
  key={feature.title}
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ delay: index * 0.08 }}
  viewport={{ once: true }}
  whileHover={{
    y: -10,
    scale: 1.02,
  }}
  className="group relative overflow-hidden rounded-3xl border border-zinc-800 bg-white/[0.03] p-8 text-center backdrop-blur-sm transition-all duration-500 hover:border-orange-500 hover:shadow-[0_20px_60px_rgba(249,115,22,.18)]"
>

  {/* Halo */}

  <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-orange-500/5 blur-3xl transition duration-500 group-hover:bg-orange-500/15" />

  <div className="relative z-10 flex h-full flex-col items-center">

    <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-red-700 to-orange-500 shadow-[0_0_30px_rgba(185,28,28,.35)]">
      <Icon
        size={36}
        className="text-white"
      />
    </div>

    <h3 className="text-2xl font-black uppercase text-white">
      {feature.title}
    </h3>

    <div className="my-5 h-[2px] w-20 rounded-full bg-gradient-to-r from-red-600 to-orange-500" />

    <p className="max-w-sm leading-8 text-zinc-400">
      {feature.text}
    </p>

  </div>

</motion.div>
            );
          })}

        </div>

      </div>

      {/* Separador */}

      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-red-700/50 to-transparent" />

    </section>
  );
}