"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const burgers = [
  {
    nombre: "La Clásica",
    precio: "11,95€",
    descripcion: "La Smash Burger más clásica y equilibrada.",
    imagen: "/burguers/clasica.png",
    ingredientes: [
      "Pan de patata",
      "Doble Smash",
      "Cheddar americano",
      "Bacon",
      "Pepinillo",
      "Salsa 13",
    ],
  },
  {
    nombre: "La Ahumada",
    precio: "12,95€",
    descripcion: "Sabor intenso con queso ahumado y bacon.",
    imagen: "/burguers/ahumada.png",
    ingredientes: [
      "Pan de patata",
      "Doble Smash",
      "Queso ahumado",
      "Mermelada de bacon",
      "Cebolla crispy",
      "Mayonesa ahumada",
    ],
  },
  {
    nombre: "La Pulled Pork",
    precio: "12,95€",
    destacada: true,
    descripcion: "Nuestra hamburguesa más pedida.",
    imagen: "/burguers/pulled.png",
    ingredientes: [
      "Pan de patata",
      "Doble Smash",
      "Pulled Pork BBQ",
      "Cheddar",
      "Cebolla encurtida",
      "Mostaza y miel",
    ],
  },
];

export default function Burgers() {
  return (
    <section
      id="carta"
      className="bg-[#090909] px-6 py-32"
    >
      <div className="relative mx-auto flex max-w-7xl flex-col items-center">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-5xl font-black uppercase text-white md:text-7xl"
        >
          Nuestra Carta
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mt-8 mb-24 max-w-2xl text-center text-lg leading-8 text-zinc-400"
        >
          Tres Smash Burgers elaboradas al momento con carne premium,
          ingredientes frescos y mucho carácter.
        </motion.p>

        <div className="grid gap-10 lg:grid-cols-3">

          {burgers.map((burger, index) => (

            <motion.div
              key={burger.nombre}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              className={`group relative overflow-hidden rounded-[34px] border bg-gradient-to-b from-[#181818] via-[#111111] to-black transition-all duration-500 ${
                burger.destacada
                  ? "border-orange-500 shadow-[0_0_70px_rgba(249,115,22,.20)]"
                  : "border-zinc-800 hover:border-red-700 hover:shadow-[0_25px_70px_rgba(185,28,28,.25)]"
              }`}
            >

              {burger.destacada && (

                <div className="absolute left-1/2 top-5 z-30 -translate-x-1/2">

                  <div className="rounded-full border border-orange-300/30 bg-gradient-to-r from-orange-500 to-red-600 px-7 py-2 shadow-[0_0_30px_rgba(249,115,22,.35)]">

                    <span className="text-[11px] font-black uppercase tracking-[0.35em] text-white">
                      LA FAVORITA
                    </span>

                  </div>

                </div>

              )}

              <div className="absolute inset-0 opacity-0 transition duration-700 group-hover:opacity-100">

                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(239,68,68,.08),transparent_70%)]"/>

              </div>

              <div
                className={`relative flex h-80 items-center justify-center overflow-hidden ${
                  burger.destacada ? "pt-10" : ""
                }`}
              >

                <div className="absolute h-64 w-64 rounded-full bg-red-700/20 blur-[90px]" />

                <Image
                  src={burger.imagen}
                  alt={burger.nombre}
                  width={430}
                  height={430}
                  className="relative z-10 h-[340px] w-auto object-contain transition-all duration-700 group-hover:-translate-y-4 group-hover:scale-110"
                />

              </div>

              <div className="p-8">

                <h3 className="text-3xl font-black uppercase text-white">
                  {burger.nombre}
                </h3>

                <p className="mt-3 text-zinc-500">
                  {burger.descripcion}
                </p>

                <div className="mt-5 h-[2px] w-20 rounded-full bg-gradient-to-r from-red-600 to-orange-500"/>

                <ul className="mt-8 space-y-4">

                  {burger.ingredientes.map((ingrediente) => (

                    <li
                      key={ingrediente}
                      className="flex items-center gap-3 text-zinc-300"
                    >

                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-500/15">

                        <Check
                          size={14}
                          className="text-orange-400"
                        />

                      </div>

                      <span>{ingrediente}</span>

                    </li>

                  ))}

                </ul>

                <div className="mt-10 mb-24 border-t border-zinc-800 pt-7">

                  <div className="flex items-center justify-between">

                    <div>

                      <p className="mb-2 text-xs uppercase tracking-[0.35em] text-zinc-500">
                        Desde
                      </p>

                      <h4 className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-5xl font-black text-transparent">
                        {burger.precio}
                      </h4>

                    </div>

                  </div>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-24 text-center"
        >

          <p className="mx-auto mb-32 max-w-3xl text-center text-lg leading-8 text-zinc-400">
  También encontrarás patatas, alitas, fingers de pollo, tequeños,
  bebidas y menú infantil para completar tu experiencia.
</p>

        </motion.div>

      </div>
    </section>
  );
}