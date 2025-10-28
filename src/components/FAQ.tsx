"use client";

import { faqData } from "@/data/obstaclesData";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const FAQ = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (id: number) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="py-20  bg-white rounded-lg p-4 mx-32">
      <div className="flex gap-4 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4 text-right">
            FAQ
          </h1>
          <p className="text-2xl font-bold text-gray-900 mb-4 text-nowrap">
            سوالات متداولی که از ما می‌پرسید
          </p>
          <p className="text-base text-gray-600 max-w-3xl mx-auto">
            پاسخ سوالات رایج شما را در این بخش پیدا کنید
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto w-full">
          <div className="space-y-4 ">
            {faqData.map((item: FAQItem, index: number) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-[#FCFCFC] rounded-2xl border border-gray-100 overflow-hidden w-full"
              >
                <button
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-8 py-4 text-right flex items-center justify-between hover:bg-gray-50 transition-colors duration-300"
                >
                  <h3 className="text-lg font-semibold text-gray-900 flex-1">
                    {item.question}
                  </h3>
                  <motion.div
                    animate={{ rotate: openItems.includes(item.id) ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 font-bold text-xl mr-4 flex-shrink-0"
                  >
                    {openItems.includes(item.id) ? "−" : "+"}
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openItems.includes(item.id) && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-8 pb-6">
                        <div className="border-t border-gray-200 pt-4">
                          <p className="text-gray-600 leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
