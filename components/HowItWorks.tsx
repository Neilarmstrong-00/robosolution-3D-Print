"use client";

import { motion } from "framer-motion";
import { UploadCloud, Settings, Truck } from "lucide-react";

const steps = [
  {
    id: 1,
    title: "Upload Your Design",
    description: "Submit your STL, OBJ, or STEP files through our secure contact form, along with your specifications.",
    icon: <UploadCloud className="w-10 h-10 text-robo-cyan" />,
  },
  {
    id: 2,
    title: "Expert Consultation",
    description: "Our engineers review your files, recommend the best materials, and provide a transparent quote.",
    icon: <Settings className="w-10 h-10 text-robo-blue" />,
  },
  {
    id: 3,
    title: "Print & Deliver",
    description: "We bring your idea to life using high-quality 3D printers and ship it directly to your doorstep.",
    icon: <Truck className="w-10 h-10 text-robo-cyan" />,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-robo-dark relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-robo-cyan/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-orbitron text-3xl md:text-5xl font-bold text-white mb-4"
          >
            How It <span className="text-robo-cyan">Works</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-robo-text/80 text-lg max-w-2xl mx-auto"
          >
            From digital concept to physical reality in three simple steps.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-robo-cyan/0 via-robo-cyan/50 to-robo-cyan/0 z-0"></div>

          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative z-10 flex flex-col items-center text-center group"
            >
              <div className="w-24 h-24 rounded-full bg-robo-dark border border-robo-cyan/30 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(0,240,255,0.1)] group-hover:shadow-[0_0_40px_rgba(0,240,255,0.3)] group-hover:scale-110 transition-all duration-300">
                {step.icon}
              </div>
              <h3 className="font-orbitron text-xl font-bold text-white mb-3">
                {step.title}
              </h3>
              <p className="text-robo-text/80">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
