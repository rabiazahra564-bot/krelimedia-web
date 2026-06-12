"use client";

import { useState } from "react";
import { useSound } from "./useSound";
import { motion } from "framer-motion";
import Image from "next/image";

const teamMembers = [
  {
    name: "Atta Ul Mustafa",
    role: "CEO",
    image: "/atta.jpeg",
    linkedin: "#",
  },
  {
    name: "Rabia Zehra",
    role: "Managing Director",
    image: "/rabia.jpeg",
    linkedin: "#",
  },
  {
    name: "Muntazir Ali Shan",
    role: "Creative Head",
    image: "/ali.png",
    linkedin: "https://linkedin.com/in/muntazir-ali-shan-519772252",
  },
  {
    name: "Abdul Moiz",
    role: "Growth & Ecosystem Lead",
    image: "/moiz.jpeg",
    linkedin: "#",
  },
];

export default function TeamSection() {
  const [flippedId, setFlippedId] = useState<number | null>(null);

  const playClick = useSound("/sounds/click.mp3", { volume: 0.5 });

  return (
    <section className="bg-[#f5f4ee] py-36 md:py-44 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-bebas text-6xl md:text-8xl text-brand-green uppercase leading-none tracking-tighter mb-6"
          >
            The Power Behind <br /> Our Success
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-brand-green/70 text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed"
          >
            Meet the creative minds and growth strategists driving real results for brands like yours.
          </motion.p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="perspective-[1200px] cursor-pointer"
              style={{ perspective: "1200px" }}
            >
              <motion.div
                className="relative w-full aspect-[3/4] cursor-pointer"
                animate={{ rotateY: flippedId === index ? 180 : 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformStyle: "preserve-3d" }}
                onClick={() => setFlippedId(flippedId === index ? null : index)}
              >
                {/* Front — Photo + Name + Role */}
                <div
                  className="absolute inset-0 bg-white p-5 rounded-[32px] shadow-sm flex flex-col backface-hidden"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <div className="w-full aspect-[4/5] overflow-hidden rounded-[20px] mb-5 bg-gray-100 relative">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover grayscale-[0.15] hover:grayscale-0 transition-all duration-700"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div className="text-brand-green">
                      <h3 className="font-bebas text-3xl md:text-4xl uppercase tracking-tighter leading-none mb-1">
                        {member.name}
                      </h3>
                      <p className="text-sm md:text-base font-medium opacity-80">{member.role}</p>
                    </div>
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => { e.stopPropagation(); playClick(); }}
                      className="self-end bg-brand-green text-white p-2.5 rounded-full hover:scale-110 transition-transform shadow-md"
                      aria-label={`${member.name}'s LinkedIn`}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                      </svg>
                    </a>
                  </div>
                </div>

                {/* Back — Simple placeholder */}
                <div
                  className="absolute inset-0 bg-white p-5 rounded-[32px] shadow-sm flex flex-col items-center justify-center text-center backface-hidden"
                  style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                >
                  <div className="text-brand-green px-4">
                    <span className="font-bebas text-5xl block mb-4 text-brand-green/20">{member.name.split(" ")[0]}</span>
                    <div className="w-12 h-0.5 bg-brand-green/20 mx-auto mb-4" />
                    <button
                      onClick={() => setFlippedId(null)}
                      className="mt-6 text-xs uppercase tracking-widest text-brand-green/50 hover:text-brand-green transition-colors font-bold"
                    >
                      Flip Back
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}