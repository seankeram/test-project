"use client";

import { motion } from "framer-motion";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Obstacle } from "../data/obstaclesData";

// Import Swiper styles
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";

interface ObstaclesSwiperProps {
  obstacles: Obstacle[];
}

const ObstaclesSwiper = ({ obstacles }: ObstaclesSwiperProps) => {
  return (
    <div className="relative">
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        loop={true}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        breakpoints={{
          640: {
            slidesPerView: 4,
          },
          1024: {
            slidesPerView: 4,
          },
          1280: {
            slidesPerView: 4,
          },
        }}
        className="pb-16"
      >
        {obstacles.map((obstacle, index) => (
          <SwiperSlide key={obstacle.id}>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="h-full"
            >
              <div
                className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-all duration-300 h-full flex flex-col group mr-9"
                style={{ width: "282px", height: "226px" }}
              >
                <div className="flex items-center justify-center mb-6">
                  <Image
                    src={obstacle.icon}
                    alt={obstacle.title}
                    width={64}
                    height={64}
                  />
                </div>
                <h3 className="text-xs font-bold text-gray-500 mb-4 flex items-center justify-center ">
                  {obstacle.title}
                </h3>
                <p className="text-xs font-bold text-gray-500 text-center">
                  {obstacle.description}
                </p>
                <div className="mt-6">
                  <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-300">
                    مطالعه بیشتر →
                  </button>
                </div>
              </div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="swiper-button-prev  !text-gray-500 !text-2xl !w-12 !h-12 !bg-white !rounded-full !shadow-lg hover:!bg-blue-50 transition-colors duration-300 !right-auto !left-4" />
      <div className="swiper-button-next !text-gray-500 !text-2xl !w-12 !h-12 !bg-white !rounded-full !shadow-lg hover:!bg-blue-50 transition-colors duration-300 !left-auto !right-4" />
    </div>
  );
};

export default ObstaclesSwiper;
