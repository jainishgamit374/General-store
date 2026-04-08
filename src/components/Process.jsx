import React from 'react';
import { motion } from 'framer-motion';
import { FiDroplet, FiEdit3, FiPackage, FiSun } from 'react-icons/fi';
import Container from './Container';

const Process = () => {
  const steps = [
    {
      id: "01",
      title: "Source & Select",
      desc: "Premium spices are carefully sourced from trusted farms across India and hand-selected for peak quality.",
      icon: FiDroplet,
    },
    {
      id: "02",
      title: "Roast & Toast",
      desc: "Each spice is individually hand-roasted at precise temperatures to unlock its deepest aromatic potential.",
      icon: FiEdit3,
    },
    {
      id: "03",
      title: "Grind & Blend",
      desc: "Stone-ground in small batches and expertly blended using time-honored family recipes for perfect proportions.",
      icon: FiPackage,
    },
    {
      id: "04",
      title: "Pack & Seal",
      desc: "Freshly packed in airtight containers to lock in the aroma, flavor, and potency of every spice.",
      icon: FiSun,
    }
  ];

  return (
    <section className="section-space bg-[#FFFAF4] relative overflow-hidden">
      <Container>
        <motion.div
          className="section-intro mb-10 md:mb-12"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <span className="section-kicker text-saffron-600">Our Process</span>
          <h2 className="section-title text-neutral-900">
            From Farm to <span className="text-gradient">Your Kitchen</span>
          </h2>
          <p className="section-copy">
            Every Uma Masala blend goes through a meticulous 4-step craft process to ensure the highest quality.
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-11 left-[10%] right-[10%] h-0.5 bg-linear-to-r from-neutral-200 via-saffron-300 to-neutral-200 z-0"></div>

          <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                className="flex flex-col items-center text-center group"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <div className="relative mb-5">
                  <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border-[5px] border-white bg-linear-to-br from-saffron-400 to-saffron-600 shadow-lg transition-transform duration-500 group-hover:scale-110">
                    <step.icon size={26} className="text-white" />
                  </div>
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center font-display font-bold text-saffron-600 shadow-md border border-saffron-100 z-20 text-xs">
                    {step.id}
                  </div>
                </div>

                <h3 className="font-display font-bold text-lg text-neutral-900 mb-2">{step.title}</h3>
                <p className="font-body text-neutral-500 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Process;
