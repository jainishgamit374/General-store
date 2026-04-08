import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiUsers, FiHeart, FiGlobe } from 'react-icons/fi';
import PageLayout from '../components/PageLayout';
import Container from '../components/Container';
import AnimatedText from '../components/AnimatedText';

const AboutPage = () => {
  const milestones = [
    { year: '1995', title: 'The Journey Begins', desc: 'Founded with a small team passionate about authentic Indian spices and traditional grinding methods.' },
    { year: '2002', title: 'First Spice Mill', desc: 'Set up our first state-of-the-art spice mill while maintaining traditional stone-grinding methods.' },
    { year: '2010', title: 'Pan-India Reach', desc: 'Expanded distribution to serve families and restaurants across all major Indian cities.' },
    { year: '2018', title: 'Innovation & Growth', desc: 'Launched 8 new specialty blends and modernized our quality control processes.' },
    { year: '2024', title: 'Going Digital', desc: 'Launched our e-commerce platform to deliver fresh spices directly to your doorstep.' },
  ];

  const values = [
    { icon: FiAward, title: 'Quality First', desc: 'We never compromise on the quality of our spices or traditional processes.' },
    { icon: FiUsers, title: 'Community Driven', desc: 'Empowering local farmers and supporting traditional spice-growing communities.' },
    { icon: FiHeart, title: 'Made with Love', desc: 'Every masala blend is crafted with genuine care, passion, and heritage.' },
    { icon: FiGlobe, title: 'Sustainable', desc: 'Eco-friendly packaging and sustainable sourcing from trusted Indian farms.' },
  ];

  return (
    <PageLayout>
      {/* Hero */}
      <Container className="page-hero-shell">
        <section className="page-hero page-hero-center bg-neutral-950">
          <div className="absolute inset-0 z-0">
            <img src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=1600&h=900&fit=crop" alt="" className="h-full w-full object-cover opacity-20 mask-image-gradient-b" />
            <div className="absolute inset-0 bg-linear-to-r from-neutral-950 via-neutral-950/80 to-transparent"></div>
          </div>

          <div className="page-hero-body">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="page-hero-kicker bg-saffron-500/5 text-saffron-400">Our Story</span>
              <h1 className="page-hero-title mt-4">
                <AnimatedText text="Crafting Perfection Since 1995" className="justify-center" />
              </h1>
              <p className="page-hero-copy">
                Three decades of handcrafted excellence. Uma Masala is more than a brand. It is a legacy of authentic
                flavor, traditional craftsmanship, and unwavering quality.
              </p>
            </motion.div>
          </div>
        </section>
      </Container>

      {/* Story section */}
      <section className="section-space">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                <img src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&h=1000&fit=crop" alt="Our Heritage" className="w-full aspect-4/5 object-cover" />
                <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent"></div>
              </div>

              <div className="absolute -bottom-4 -right-2 rounded-2xl border-4 border-[#FFFAF4] bg-saffron-500 p-5 text-white shadow-2xl sm:-bottom-6 sm:right-2 lg:p-7">
                <div className="mb-1.5 font-display text-3xl font-bold lg:text-4xl">30+</div>
                <div className="font-heading text-xs font-semibold uppercase tracking-wider lg:text-sm">Years of Trust</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h2 className="section-title mb-6 text-left text-neutral-900">
                Where Tradition Meets <span className="text-gradient">Excellence</span>
              </h2>
              <p className="type-copy-lg mb-5 text-neutral-600">
                Uma Masala was born from a simple belief: that the best spices come from the heart. Our founder started
                with a home kitchen and a dream to share authentic, freshly ground masalas with the world.
              </p>
              <p className="type-copy-lg mb-5 text-neutral-600">
                Today, we're proud to serve over 50,000 families across India, while staying true to the traditional
                stone-grinding methods that make our spices special. Each blend is still handcrafted, roasted, and packed with love.
              </p>
              <p className="type-copy-lg text-neutral-500">
                As a proud product of Uma Technofab, we combine decades of manufacturing expertise with artisanal spice
                craftsmanship to deliver the finest masala blends to your kitchen.
              </p>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Values section */}
      <section className="section-space-tight border-y border-neutral-100 bg-white">
        <Container>
          <motion.div
            className="section-intro mb-10 md:mb-12"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-kicker text-saffron-600">What We Stand For</span>
            <h2 className="section-title text-neutral-900">
              Our <span className="text-gradient">Core Values</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="rounded-2xl border border-neutral-100 bg-neutral-50 p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_-10px_rgba(197,139,77,0.15)]"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-neutral-100 bg-white shadow-sm">
                  <value.icon size={22} className="text-saffron-600" />
                </div>
                <h3 className="mb-2.5 font-display text-lg font-bold text-neutral-900">{value.title}</h3>
                <p className="section-copy text-sm">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Milestones section */}
      <section className="section-space bg-[#FFFAF4]">
        <Container>
          <motion.div
            className="section-intro mb-10 md:mb-12"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-kicker text-saffron-600">Our Journey</span>
            <h2 className="section-title text-neutral-900">
              Key <span className="text-gradient">Milestones</span>
            </h2>
          </motion.div>

          <div className="relative space-y-6 md:space-y-8">
            <div className="absolute bottom-0 left-8 top-0 w-0.5 bg-linear-to-b from-saffron-200 via-saffron-400 to-transparent sm:left-9"></div>

            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="relative z-10 flex items-start gap-4 md:gap-6"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-neutral-800 bg-neutral-900 shadow-lg sm:h-18 sm:w-18">
                  <span className="font-display text-lg font-bold text-saffron-400">{milestone.year}</span>
                </div>
                <div className="grow rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm md:p-6">
                  <h3 className="mb-1.5 font-display text-xl font-bold text-neutral-900">{milestone.title}</h3>
                  <p className="section-copy text-sm">{milestone.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>
    </PageLayout>
  );
};

export default AboutPage;
