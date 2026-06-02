"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What file formats do you accept?",
    answer: "We primarily accept STL, OBJ, and STEP files for 3D printing. If you have another format or just an idea, you can upload sketches or reference images and our team can help you model it."
  },
  {
    question: "How long does a typical print take?",
    answer: "Turnaround times depend on the size and complexity of the print. Small items like keychains can be ready in 1-2 days, while large custom enclosures or mechanical parts might take 3-5 days."
  },
  {
    question: "What materials do you print with?",
    answer: "We offer PLA, PETG, ABS, and TPU (Flexible) as standard options. PLA is great for display items, PETG/ABS for mechanical/outdoor use, and TPU for flexible parts. If you need special materials like Carbon Fiber infused nylon, please let us know in the notes."
  },
  {
    question: "Do you ship internationally?",
    answer: "Currently, we focus on domestic delivery, but we can arrange international shipping on a case-by-case basis. Please contact us for a custom shipping quote."
  },
  {
    question: "Can I get a custom color?",
    answer: "Yes! We have a wide variety of colors available, including standard colors, silks, mattes, and dual-tone filaments. You can specify your desired color when filling out the inquiry form."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-robo-dark/95 border-t border-white/5 relative z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-orbitron text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Frequently Asked <span className="text-robo-cyan">Questions</span>
          </motion.h2>
          <p className="text-robo-text/80 text-lg">
            Got a question? We've got answers.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              key={index}
              className="bg-robo-gray/30 border border-white/10 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none hover:bg-white/5 transition-colors"
              >
                <span className="font-orbitron font-semibold text-white text-lg">
                  {faq.question}
                </span>
                <ChevronDown 
                  className={`w-5 h-5 text-robo-cyan transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""}`}
                />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-robo-text/80 border-t border-white/5 pt-3">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
