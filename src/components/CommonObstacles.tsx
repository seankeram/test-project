"use client";

import { motion } from "framer-motion";
import { obstacles } from "../data/obstaclesData";
import ObstaclesSwiper from "./ObstaclesSwiper";

const CommonObstacles = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-[#43217C] to-[#7A3DE2] h-60 mb-32">
      <div className="container mx-auto px-4 mt-[-50px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xl font-bold text-white max-w-3xl mx-auto">
            موانع رایج در دریافت خدمات تولید محتوا برای کسب‌وکارها
          </p>
        </motion.div>

        <ObstaclesSwiper obstacles={obstacles} />
      </div>
    </section>
  );
};

export default CommonObstacles;
