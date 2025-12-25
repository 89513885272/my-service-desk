"use client"
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Header } from '@/components/shared/Header'
import { Users, ShoppingBasket, DollarSign, Package, Trash2, Plus, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, orders: 0, revenue: 0, services: 0 })
  const [services, setServices] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  
  // Состояния для новой услуги
  const [isAdding, setIsAdding] = useState(false)
  const [newService, setNewService] = useState({ title: '', description: '', price: '', image_url: '' })

  useEffect(() => {
    fetchAdminData()
  }, [])

  const fetchAdminData = async () => {
    setLoading(true)
    const { count: userCount } = await supabase.from('profiles').select('*', { count: 'exact', head: true })
    const { data: servicesData, count: serviceCount } = await supabase.from('services').select('*', { count: 'exact' }).order('created_at', { ascending: false })
    const { data: cartData } = await supabase.from('cart').select('services(price)')
    
    const totalRevenue = cartData?.reduce((sum, item: any) => sum + (item.services?.price || 0), 0) || 0

    setStats({
      users: userCount || 0,
      services: serviceCount || 0,
      orders: cartData?.length || 0,
      revenue: totalRevenue
    })

    if (servicesData) setServices(servicesData)
    setLoading(false)
  }

  // ФУНКЦИЯ ДОБАВЛЕНИЯ
  const handleAddService = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const { data, error } = await supabase
      .from('services')
      .insert([
        { 
          title: newService.title, 
          description: newService.description, 
          price: parseFloat(newService.price), 
          image_url: newService.image_url 
        }
      ])
      .select()

    if (error) {
      alert("Ошибка: " + error.message)
    } else {
      setServices([data[0], ...services]) // Добавляем в начало списка
      setNewService({ title: '', description: '', price: '', image_url: '' }) // Чистим форму
      setIsAdding(false) // Закрываем форму
      fetchAdminData() // Обновляем стату
    }
  }

  const deleteService = async (id: string) => {
    const { error } = await supabase.from('services').delete().eq('id', id)
    if (!error) {
      setServices(services.filter(s => s.id !== id))
      fetchAdminData()
    }
  }

  if (loading) return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-white font-mono uppercase tracking-widest text-xs">Accessing Mainframe...</div>

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pb-20">
      <Header />
      <div className="container mx-auto pt-32 px-6">
        
        <div className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-4xl font-bold italic tracking-tighter uppercase">Панель управления</h1>
            <p className="text-gray-500 text-sm mt-2 font-medium uppercase tracking-widest">System Administrator Status: <span className="text-green-500">Active</span></p>
          </div>
          <button 
            onClick={() => setIsAdding(!isAdding)}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all active:scale-95 ${isAdding ? 'bg-white/10 text-white' : 'bg-blue-600 text-white hover:bg-blue-500'}`}
          >
            {isAdding ? <X size={18} /> : <Plus size={18} />}
            {isAdding ? 'Отмена' : 'Добавить услугу'}
          </button>
        </div>

        {/* ФОРМА ДОБАВЛЕНИЯ (появляется по клику) */}
        <AnimatePresence>
          {isAdding && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-12"
            >
              <form onSubmit={handleAddService} className="bg-white/5 border border-white/10 p-8 rounded-[32px] grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <input 
                    type="text" placeholder="Название услуги" required
                    value={newService.title} onChange={e => setNewService({...newService, title: e.target.value})}
                    className="w-full bg-black/40 border border-white/5 rounded-xl px-5 py-3 outline-none focus:border-blue-500 transition-all"
                  />
                  <input 
                    type="number" placeholder="Цена (USD)" required
                    value={newService.price} onChange={e => setNewService({...newService, price: e.target.value})}
                    className="w-full bg-black/40 border border-white/5 rounded-xl px-5 py-3 outline-none focus:border-blue-500 transition-all"
                  />
                  <input 
                    type="text" placeholder="URL картинки (Unsplash)"
                    value={newService.image_url} onChange={e => setNewService({...newService, image_url: e.target.value})}
                    className="w-full bg-black/40 border border-white/5 rounded-xl px-5 py-3 outline-none focus:border-blue-500 transition-all"
                  />
                </div>
                <div className="space-y-4 flex flex-col">
                  <textarea 
                    placeholder="Описание услуги" required rows={4}
                    value={newService.description} onChange={e => setNewService({...newService, description: e.target.value})}
                    className="w-full bg-black/40 border border-white/5 rounded-xl px-5 py-3 outline-none focus:border-blue-500 transition-all flex-grow"
                  />
                  <button type="submit" className="w-full bg-white text-black font-bold py-3 rounded-xl hover:bg-blue-500 hover:text-white transition-all">
                    СОХРАНИТЬ В БАЗУ
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* СЕТКА СТАТИСТИКИ */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          {[
            { label: 'Пользователи', val: stats.users, icon: <Users className="text-blue-500" />, color: 'bg-blue-500/10' },
            { label: 'Услуг в базе', val: stats.services, icon: <Package className="text-purple-500" />, color: 'bg-purple-500/10' },
            { label: 'Всего заказов', val: stats.orders, icon: <ShoppingBasket className="text-orange-500" />, color: 'bg-orange-500/10' },
            { label: 'Оборот ($)', val: stats.revenue, icon: <DollarSign className="text-green-500" />, color: 'bg-green-500/10' },
          ].map((card, i) => (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} key={i} 
              className="bg-white/5 border border-white/10 p-6 rounded-[32px]"
            >
              <div className={`w-10 h-10 ${card.color} rounded-xl flex items-center justify-center mb-4`}>{card.icon}</div>
              <p className="text-gray-500 text-[10px] uppercase tracking-widest font-bold mb-1">{card.label}</p>
              <h3 className="text-3xl font-light tracking-tighter">{card.val}</h3>
            </motion.div>
          ))}
        </div>

        {/* ТАБЛИЦА */}
        <div className="bg-white/5 border border-white/10 rounded-[40px] overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] uppercase tracking-widest text-gray-500 border-b border-white/5">
                <th className="px-8 py-6">Service Name</th>
                <th className="px-8 py-6">Price</th>
                <th className="px-8 py-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {services.map((service) => (
                <tr key={service.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-8 py-6 font-medium text-gray-300">{service.title}</td>
                  <td className="px-8 py-6 text-blue-500 font-mono">${service.price}</td>
                  <td className="px-8 py-6 text-right">
                    <button onClick={() => deleteService(service.id)} className="p-3 text-gray-600 hover:text-red-500 transition-all">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}