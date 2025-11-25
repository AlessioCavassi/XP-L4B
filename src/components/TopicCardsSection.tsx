"use client";

import React from "react";
import { motion } from 'framer-motion';
import Image from 'next/image';

const Card = ({
  className,
  image,
  children,
  onClick,
}: {
  className?: string;
  image?: string;
  children?: React.ReactNode;
  onClick?: () => void;
}) => {
  return (
    <motion.div
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      onClick={onClick}
      className={`w-full max-w-[350px] mx-auto cursor-pointer h-auto min-h-[400px] overflow-hidden bg-white/5 rounded-2xl shadow-[0_0_15px_RGBA(101,191,176,0.1)] border border-[var(--aqua-green)]/20 backdrop-blur-sm ${className}`}
    >
      {image && (
        <div className="relative h-48 sm:h-60 rounded-t-xl overflow-hidden w-full">
          <Image
            src={image}
            alt="card"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      )}
      {children && (
        <div className="p-6 flex flex-col gap-y-3">
          {children}
        </div>
      )}
    </motion.div>
  );
};

const TopicCardsSection = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8 lg:gap-12 justify-center items-stretch">
        {/* Card per HR */}
        <div className="w-full md:flex-1 max-w-md mx-auto">
          <h3 className="text-2xl md:text-3xl font-bold text-[var(--aqua-green)] mb-6 text-center">PER HR</h3>
          <Card 
            image="/images/hr/card1.jpg"
            onClick={() => window.location.href = '/hr'}
          >
            <h2 className="text-xl font-semibold text-white mb-2">Formazione e Sviluppo</h2>
            <p className="text-white">
              Soluzioni innovative per l&apos;onboarding, la formazione continua e lo sviluppo delle competenze del team.
            </p>
          </Card>
        </div>

        {/* Card centrale generica */}
        <div className="w-full md:flex-1 max-w-md mx-auto mt-8 md:mt-0">
          <h3 className="text-2xl md:text-3xl font-bold text-[var(--aqua-green)] mb-6 text-center">CARDS</h3>
          <Card 
            className="bg-black shadow-[0_0_25px_rgba(0,0,0,0.8)] border-[var(--aqua-green)]/40 backdrop-blur-0"
            image="/images/cards/giocodicartecollezionabilixpl4b.png"
            onClick={() => window.location.href = '/prodotti'}
          >
            <h2 className="text-xl font-semibold text-white mb-2">CARDS</h2>
            <p className="text-white">
              Spazio dedicato alle tue card. Qui potrai inserire l&apos;immagine e il contenuto definitivo.
            </p>
          </Card>
        </div>

        {/* Card per MARKETING */}
        <div className="w-full md:flex-1 max-w-md mx-auto mt-8 md:mt-0">
          <h3 className="text-2xl md:text-3xl font-bold text-[var(--aqua-green)] mb-6 text-center">PER MARKETING</h3>
          <Card 
            image="/images/marketing/card1.jpg"
            onClick={() => window.location.href = '/marketing'}
          >
            <h2 className="text-xl font-semibold text-white mb-2">Engagement e Campagne</h2>
            <p className="text-white">
              Crea esperienze memorabili che catturano l&apos;attenzione del pubblico e generano lead di qualità.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TopicCardsSection;