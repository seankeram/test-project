"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center ">
      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 order-2 lg:order-1"
          >
            <h1 className="text-2xl  font-bold text-gray-900 leading-tight text-nowrap">
              کمپین‌های بازاریابی و تبلیغاتی
            </h1>
            <p className="text-lg  text-gray-500 font-semibold">
              آیا به دنبال راهی مطمئن برای دیده شدن برندتان هستید؟ مشاوره رایگان
              ما به شما کمک می‌کند تا مسیر موفقیت را پیدا کنید. همین حالا قدم
              اول را بردارید!
              <br />
              جهت دریافت مشاوره رایگان با شماره‌ی زیر تماس بگیرید
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#7A3DE2] text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors duration-300 shadow-lg"
              >
                دریافت مشاوره
              </motion.button>
            </div>
          </motion.div>
          <div className="order-1 ">
            <Image src="/hero.svg" alt="Hero Image" width={690} height={420} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
