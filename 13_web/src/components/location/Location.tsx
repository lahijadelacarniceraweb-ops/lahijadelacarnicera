"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Clock3,
  Camera,
  Navigation,
  Waves,
} from "lucide-react";

export default function Location() {
  return (
    <section
      id="ubicacion"
      className="border-t border-zinc-800 bg-[#0A0A0A] px-6 py-32"
    >
      <div className="relative mx-auto flex max-w-7xl flex-col items-center">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-5 text-center text-5xl font-black uppercase text-white md:text-7xl"
        >
          Encuéntranos
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mb-20 max-w-3xl text-center text-lg leading-8 text-zinc-400"
        >
          Nuestro Food Truck está situado en primera línea de la Playa de
          Daimús. Ven a disfrutar de una auténtica Smash Burger frente al mar.
        </motion.p>

        <div className="grid items-center gap-14 lg:grid-cols-2">

          {/* Información */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >

            <div className="rounded-3xl border border-zinc-800 bg-gradient-to-b from-zinc-900 to-black p-7 transition duration-300 hover:border-red-700">

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-red-700 to-orange-500">
                <MapPin className="text-white" size={26} />
              </div>

              <h3 className="mb-2 text-lg font-black uppercase text-white">
                Dirección
              </h3>

              <p className="leading-8 text-zinc-400">
                Avenida Neptuno 12
                <br />
                Playa de Daimús (Valencia)
              </p>

            </div>

            <div className="rounded-3xl border border-zinc-800 bg-gradient-to-b from-zinc-900 to-black p-7 transition duration-300 hover:border-red-700">

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-red-700 to-orange-500">
                <Clock3 className="text-white" size={26} />
              </div>

              <h3 className="mb-2 text-lg font-black uppercase text-white">
                Horario
              </h3>

              <p className="leading-8 text-zinc-400">
                Todos los días
                <br />
                20:00 · 00:00
              </p>

            </div>

            <div className="rounded-3xl border border-zinc-800 bg-gradient-to-b from-zinc-900 to-black p-7 transition duration-300 hover:border-red-700">

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-red-700 to-orange-500">
                <Camera className="text-white" size={26} />
              </div>

              <h3 className="mb-2 text-lg font-black uppercase text-white">
                Instagram
              </h3>

              <p className="text-zinc-400">
                @lahijadelacarnicera
              </p>

            </div>

            <div className="rounded-3xl border border-orange-500/30 bg-gradient-to-r from-red-700/10 to-orange-500/10 p-7">

              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-red-700">
                  <Waves className="text-white" size={26} />
                </div>

                <div>

                  <h3 className="font-black uppercase text-white">
                    Frente al mar
                  </h3>

                  <p className="mt-1 text-zinc-400">
                    Cena con el ambiente único de la Playa de Daimús.
                  </p>

                </div>

              </div>

            </div>

          </motion.div>

          {/* MAPA */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[32px] border border-zinc-700 shadow-2xl"
          >

            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-black/40 to-transparent" />

            <iframe
              src="https://www.google.com/maps?q=Avenida+Neptuno+12,+Daimús,+Valencia&output=embed"
              className="h-[560px] w-full"
              loading="lazy"
              style={{ border: 0 }}
            />

          </motion.div>

        </div>

      </div>
    </section>
  );
}