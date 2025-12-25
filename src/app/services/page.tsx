"use client"
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { motion, AnimatePresence } from 'framer-motion'
import { Header } from '@/components/shared/Header'
import { ShoppingCart, Heart, Check, AlertCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface Service {
  id: string
  title: string
  description: string
  price: number
  image_url: string
}

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const [notification, setNotification] = useState<{show: boolean, msg: string, type: 'success' | 'error'}>({
    show: false, msg: '', type: 'success'
  })
  const router = useRouter()

  useEffect(() => {
    const initPage = async () => {
      // 1. Получаем сессию пользователя
      const { data: { session } } = await supabase.auth.getSession()
      setUser(session?.user ?? null)

      // 2. Получаем список услуг
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (data) setServices(data)
      setLoading(false)
    }
    initPage()
  }, [])

  const showStatus = (msg: string, type: 'success' | 'error' = 'success') => {
    setNotification({ show: true, msg, type })
    setTimeout(() => setNotification({ ...notification, show: false }), 3000)
  }

  const handleAction = async (serviceId: string, table: 'cart' | 'wishlist') => {
    if (!user) {
      showStatus('Сначала войдите в аккаунт', 'error')
      setTimeout(() => router.push('/login'), 1500)
      return
    }

    const { error } = await supabase
      .from(table)
      .insert({ user_id: user.id, service_id: serviceId })

    if (error) {
      if (error.code === '23505') { // Ошибка уникальности (уже добавлено)
        showStatus('Уже в списке', 'success')
      } else {
        showStatus('Ошибка: ' + error.message, 'error')
      }
    } else {
      showStatus(table === 'cart' ? 'Добавлено в корзину' : 'Добавлено в избранное')
    }
  }

  if (loading) return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-white">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-500 font-medium">Загрузка IT-каталога...</p>
      </div>
    </div>
  )

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500/30">
      <Header />

      {/* Уведомление */}
      <AnimatePresence>
        {notification.show && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 20 }}
            exit={{ opacity: 0, y: -50 }}
            className={`fixed top-4 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 rounded-2xl border backdrop-blur-md flex items-center gap-3 shadow-2xl ${
              notification.type === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-500' : 'bg-red-500/10 border-red-500/20 text-red-500'
            }`}
          >
            {notification.type === 'success' ? <Check size={18}/> : <AlertCircle size={18}/>}
            <span className="text-sm font-bold tracking-tight uppercase">{notification.msg}</span>
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="container mx-auto pt-32 px-6 pb-20">
        <div className="max-w-3xl mb-16">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-6xl font-bold italic tracking-tighter mb-6"
          >
            Доступные <span className="text-blue-600">сервисы</span>
          </motion.h1>
          <p className="text-gray-500 text-lg leading-relaxed">
            Выберите необходимые модули для масштабирования вашей IT-инфраструктуры. Все услуги активируются мгновенно после оформления.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-white/[0.03] border border-white/10 rounded-[40px] p-8 hover:bg-white/[0.06] transition-all duration-500 hover:border-white/20"
            >
              {/* Картинка */}
              <div className="relative aspect-[16/10] rounded-[24px] mb-8 overflow-hidden bg-black/40 border border-white/5">
                <img 
                  src={service.image_url || 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000'} 
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60" />
              </div>

              <h3 className="text-2xl font-bold mb-3 tracking-tight group-hover:text-blue-500 transition-colors">{service.title}</h3>
              <p className="text-gray-500 text-sm mb-8 line-clamp-2 leading-relaxed">
                {service.description}
              </p>
              
              <div className="flex items-center justify-between mt-auto">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest text-gray-600 mb-1 font-bold">Стоимость</span>
                  <span className="text-3xl font-light tracking-tighter">${service.price}</span>
                </div>
                
                <div className="flex gap-3">
                  <button 
                    onClick={() => handleAction(service.id, 'wishlist')}
                    className="p-4 bg-white/5 rounded-2xl text-gray-400 hover:text-red-500 hover:bg-red-500/10 transition-all active:scale-90"
                  >
                    <Heart size={22} />
                  </button>
                  <button 
                    onClick={() => handleAction(service.id, 'cart')}
                    className="p-4 bg-blue-600 rounded-2xl text-white hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20 active:scale-90"
                  >
                    <ShoppingCart size={22} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  )
}