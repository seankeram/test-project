"use client";

import { inputs, ServiceOptions } from "@/data/obstaclesData";
import { useConsultationForm } from "@/hooks/useConsultationForm";
import { motion } from "framer-motion";
import Image from "next/image";
import CustomInput from "./CustomInput";

const ConsultationForm = () => {
  const {
    formData,
    errors,
    isSubmitting,
    handleInputChange,
    handleServiceChange,
    handleSubmit,
  } = useConsultationForm();

  return (
    <section className="py-20 bg-[#F9F9F9]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <p className="text-xl  font-bold text-gray-900 mb-6">
            فرم دریافت مشاوره
          </p>
          <p className="text-base font-semibold text-gray-600 max-w-3xl mx-auto text-nowrap">
            برای ارتقای بیزینس خود به دنبال فرصتی ناب هستید؟ فرم زیر را تکمیل
            کنید تا مشاوران ما به صورت کاملان رایگان شمارا راهنمایی کنند.
          </p>
        </motion.div>

        <div className="mx-9">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white rounded-lg p-8 lg:p-12 shadow-sm"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                {inputs.map((input) => (
                  <CustomInput
                    key={input.id}
                    id={input.id}
                    name={input.name}
                    label={input.label}
                    type={input.type}
                    value={
                      formData[input.name as keyof typeof formData] as string
                    }
                    onChange={handleInputChange}
                    placeholder={input.placeholder}
                    error={errors[input.name as keyof typeof errors]}
                    icon={
                      <Image
                        src={input.icon}
                        alt={input.alt}
                        width={24}
                        height={24}
                      />
                    }
                    required
                  />
                ))}
              </div>
              <div>
                <p className="text-base font-semibold text-gray-700 mb-4">
                  نوع سرویس(های) مورد نظر خود را انتخاب کنید.
                </p>
                <div className="grid grid-cols-5 gap-4">
                  {ServiceOptions.map((service) => (
                    <motion.div
                      key={service}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center p-2 border border-gray-200 rounded-2xl cursor-pointer hover:border-gray-300 transition-colors "
                      onClick={() => handleServiceChange(service)}
                    >
                      <div className="flex items-center justify-between w-full">
                        <div className="relative">
                          <input
                            type="checkbox"
                            checked={formData.services.includes(service)}
                            onChange={() => handleServiceChange(service)}
                            className="sr-only"
                          />
                          <div
                            className={`w-6 h-6 border-1 border-gray-200 flex items-center justify-center transition-colors bg-gray-100  rounded-lg ${
                              formData.services.includes(service)
                                ? "bg-blue-600 border-blue-600"
                                : "bg-white border-gray-300"
                            }`}
                          >
                            {formData.services.includes(service) && (
                              <svg
                                className="w-4 h-4 text-blue-600"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            )}
                          </div>
                        </div>
                        <span className="text-sm font-medium text-gray-700 text-right flex-1 mr-2">
                          {service}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="grid-cols-1 gap-6">
                <CustomInput
                  id="message"
                  name="message"
                  label="در مورد درخواست خود برای ما بنویسید."
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="توضیحات (اختیاری)"
                  error={errors.message}
                  required
                  textarea
                  rows={5}
                />
              </div>
              <div className="flex justify-center">
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full  px-8 h-10 text-base rounded-2xl  transition-all duration-300  ${
                    isSubmitting
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-gray-900 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl max-w-96 "
                  }`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-2"></div>
                      در حال ارسال...
                    </div>
                  ) : (
                    "ارسال درخواست مشاوره"
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ConsultationForm;
