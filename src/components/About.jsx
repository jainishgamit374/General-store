import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';
import Container from './Container';
import AnimatedText from './AnimatedText';

const About = () => {
  const highlights = [
    "Traditional recipes passed down through generations",
    "Premium spices sourced from trusted Indian farms",
    "Stone-ground naturally for maximum potency",
    "No artificial preservatives or chemicals",
    "Hand-blended by skilled masala artisans",
    "FSSAI certified and hygienically packed"
  ];

  return (
    <section id="about" className="section-space relative overflow-hidden bg-(--color-bg)">
      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">

          {/* Image Side */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&h=1000&fit=crop"
                alt="Traditional Spice Grinding Process"
                className="w-full aspect-4/5 object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent"></div>
            </div>

            {/* Floating card */}
            <motion.div
              className="absolute -bottom-4 -right-2 rounded-2xl border-4 border-white/50 bg-white p-4 text-center shadow-[0_16px_40px_-16px_rgba(0,0,0,0.15)] sm:-bottom-6 sm:right-2 lg:-right-4 lg:p-5"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: 'spring' }}
            >
              <div className="text-3xl lg:text-4xl font-display font-bold text-gradient-gold mb-1.5">30+</div>
              <div className="text-xs font-heading font-bold uppercase tracking-widest leading-tight text-neutral-800">Years of<br />Trust</div>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="section-kicker mb-4 block text-saffron-600">Our Heritage</span>
            <h2 className="section-title mb-5 text-left text-neutral-900 lg:mb-6">
              <AnimatedText text="A Legacy of Authentic Flavor" className="text-neutral-900" />
            </h2>
            <p className="type-copy-lg mb-4 text-neutral-600 sm:mb-5">
              At Uma Masala, we believe that every spice blend tells a story. Our journey began
              over three decades ago with a simple mission — to bring the authentic taste
              of freshly ground masalas to every Indian kitchen.
            </p>
            <p className="type-copy mb-7 text-neutral-500 sm:mb-8">
              Using time-honored techniques and the finest spices, our artisans
              hand-blend each masala with meticulous care. From selecting premium spices
              to the traditional stone-grinding process, every step preserves the rich aroma
              and bold flavor that Uma Masala is known for.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4">
              {highlights.map((item, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-2.5"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, duration: 0.4 }}
                >
                  <div className="w-5 h-5 rounded-full bg-saffron-50 flex items-center justify-center shrink-0 mt-0.5">
                    <FiCheckCircle className="text-saffron-500" size={13} />
                  </div>
                  <span className="font-body text-neutral-600 text-sm leading-relaxed">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default About;
