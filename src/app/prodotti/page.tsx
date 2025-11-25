'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ParticlesBackground from '@/components/ParticlesBackground';
import MobileNavSwipe from '@/components/MobileNavSwipe';
import { motion } from 'framer-motion';
import { ImageSwiper } from '@/components/ImageSwiper';

export default function ProdottiPage() {
  return (
    <div
      className="min-h-screen"
      style={{
        background: '#000000',
        backgroundAttachment: 'fixed',
        color: '#ffffff',
      }}
    >
      <ParticlesBackground />
      <Header />

      <main>
        <section className="py-32 relative bg-[var(--purple-deep)]">
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading mb-6 text-white">
                I NOSTRI PRODOTTI
              </h1>
              <div className="w-24 h-1 bg-[var(--aqua-green)] mx-auto mb-6"></div>
              <p className="text-xl text-white/80 max-w-3xl mx-auto">
                Scopri le soluzioni XP Lab: strumenti interattivi, esperienze immersive e
                contenuti gamificati pronti per essere utilizzati nella tua azienda.
              </p>
            </motion.div>
          </div>

          <div className="absolute inset-0 bg-[var(--purple-deep)] opacity-90 z-0"></div>
          <div className="absolute inset-0 bg-grid-pattern opacity-10 z-0"></div>
        </section>

        <section className="py-20" style={{ background: '#000000' }}>
          <div className="container mx-auto px-4 flex flex-col items-center gap-12">

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="text-center text-white/80 text-sm md:text-base max-w-xl"
            >
              <p>
                Fai <span className="text-[var(--aqua-green)] font-semibold">swipe</span> verso destra o sinistra
                per scoprire  le nostre <span className="text-[var(--aqua-green)] font-semibold">XP Cards</span>.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full flex justify-center"
            >
              <ImageSwiper
                className="max-w-full"
                images="/images/prodotti/giocodicartecollezionabilixpl4bRiccardo.png,/images/prodotti/giocodicartecollezionabilixpl4bAlessio.png,/images/prodotti/giocodicartecollezionabilixpl4b.png"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="flex flex-col items-center gap-3"
            >
              <p className="text-white/80 text-sm md:text-base text-center max-w-xl">
                Vuoi usare queste cards nei tuoi percorsi formativi, eventi o campagne?
                Prenota il tuo set personalizzato XP Cards.
              </p>
              <button
                type="button"
                className="bg-[var(--aqua-green)] hover:bg-[var(--aqua-green)]/90 text-[var(--purple-deep)] font-heading font-bold py-3 px-8 rounded-full text-sm md:text-lg shadow-lg transition-all duration-300"
              >
                PRENOTA LE TUE CARDS
              </button>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />

      <MobileNavSwipe
        navItems={[
          { name: 'Home', path: '/' },
          { name: 'Servizi', path: '/servizi' },
          { name: 'Prodotti', path: '/prodotti' },
          { name: 'Chi Siamo', path: '/chi-siamo' },
          { name: 'Contatti', path: '/contatti' },
        ]}
      />
    </div>
  );
}
