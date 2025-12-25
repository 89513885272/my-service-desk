// src/components/shared/Hero.tsx
"use client"
import { motion } from 'framer-motion'

export const Hero = () => {
  return (
    <section className="relative h-screen flex flex-col justify-center items-center overflow-hidden bg-[#0a0a0a]">
      {/* фоновое свечение */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10 px-4"
      >
        <span className="text-blue-500 text-sm font-medium tracking-[0.3em] uppercase mb-6 block">
          Elite IT Solutions
        </span>
        <h1 className="text-5xl md:text-8xl font-bold text-white mb-8 tracking-tight italic">
          Ваш персональный <br /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
            Digital-консьерж
          </span>
        </h1>
        <p className="max-w-xl mx-auto text-gray-400 text-lg md:text-xl mb-10 leading-relaxed font-light">
          Премиальное обслуживание IT-инфраструктуры для компаний, которые ценят время и безупречное качество.
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-white text-black rounded-full font-bold text-sm uppercase tracking-widest hover:bg-gray-200 transition-all">
            Заказать услугу
          </button>
          <button className="px-8 py-4 border border-white/10 text-white rounded-full font-bold text-sm uppercase tracking-widest hover:bg-white/5 transition-all">
            Узнать стоимость
          </button>
        </div>
      </motion.div>

      {/* декоративный элемент снизу */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 text-gray-600 text-[10px] uppercase tracking-[0.5em]"
      >
        Scroll to explore
      </motion.div>
    </section>
  )
}