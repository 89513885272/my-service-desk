"use client"
import { Header } from '@/components/shared/Header'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Sparkles, ShieldCheck, Zap } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function Home() {
  const router = useRouter()

  // Функция для кнопки "Начать работу" или "Попробовать"
  const handleStart = async () => {
    const { data: { session } } = await supabase.auth.getSession()
    if (session) {
      router.push('/services') // Если залогинен — в каталог
    } else {
      router.push('/login') // Если нет — на вход
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500/30">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-44 pb-20 px-6 overflow-hidden">
        {/* Декоративный фон */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent -z-10" />

        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-blue-400 text-sm font-medium mb-8"
          >
            <Sparkles size={16} />
            <span>Новое поколение IT-сервисов</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-7xl md:text-8xl font-bold italic tracking-tighter mb-8 leading-[0.9]"
          >
            МАСШТАБИРУЙТЕ <br /> 
            <span className="text-blue-600">СВОЙ БИЗНЕС</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Автоматизированная платформа для заказа IT-услуг. От облачной миграции до глубокого аудита безопасности — всё в один клик.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            {/* ГЛАВНАЯ КНОПКА ДЕЙСТВИЯ */}
            <button 
              onClick={handleStart}
              className="group px-8 py-5 bg-blue-600 rounded-2xl font-bold text-lg flex items-center gap-2 hover:bg-blue-500 transition-all shadow-xl shadow-blue-600/20 active:scale-95"
            >
              Начать работу
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>

            {/* ВТОРОСТЕПЕННАЯ КНОПКА */}
            <Link 
              href="/services"
              className="px-8 py-5 bg-white/5 border border-white/10 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all active:scale-95"
            >
              Смотреть услуги
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Краткие фичи с кнопками */}
      <section className="container mx-auto py-20 px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <Zap className="text-yellow-500" />, title: "Скорость", desc: "Развертывание систем в течение 24 часов." },
            { icon: <ShieldCheck className="text-green-500" />, title: "Безопасность", desc: "Шифрование военного уровня и аудит." },
            { icon: <Sparkles className="text-blue-500" />, title: "Поддержка", desc: "Персональный менеджер для PRO клиентов." }
          ].map((feature, i) => (
            <div key={i} className="p-8 bg-white/5 border border-white/10 rounded-[32px] hover:border-blue-500/50 transition-colors">
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-500 text-sm mb-6">{feature.desc}</p>
              <Link href="/services" className="text-sm font-bold text-blue-500 flex items-center gap-1 hover:gap-2 transition-all">
                Подробнее <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
  
}