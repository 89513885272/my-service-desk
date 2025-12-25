"use client"
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Header } from '@/components/shared/Header'
import { Trash2, CreditCard, Sparkles, ShoppingBag } from 'lucide-react'
import Link from 'next/link'

export default function CartPage() {
  const [items, setItems] = useState<any[]>([])
  const [tier, setTier] = useState('Standard')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) return

    const { data: profile } = await supabase.from('profiles').select('tier').eq('id', session.user.id).single()
    if (profile) setTier(profile.tier)

    const { data: cartData } = await supabase
      .from('cart')
      .select(`id, services(title, price, id)`)
      .eq('user_id', session.user.id)
    
    if (cartData) setItems(cartData)
    setLoading(false)
  }

  const removeItem = async (id: string) => {
  try {
    // 1. Удаляем из таблицы 'cart' запись с конкретным id
    const { error } = await supabase
      .from('cart')
      .delete()
      .eq('id', id); // Удаляем именно строку с этим ID

    if (error) {
      console.error("Ошибка удаления из БД:", error.message);
      alert("Не удалось удалить: " + error.message);
      return;
    }

    // 2. Только если в БД удаление прошло успешно, убираем из стейта
    setItems((prev) => prev.filter((item) => item.id !== id));
    
  } catch (err) {
    console.error("Системная ошибка:", err);
  }
};

  const subtotal = items.reduce((sum, item) => sum + (item.services?.price || 0), 0)
  const discountRate = tier === 'Pro' ? 0.1 : tier === 'Enterprise' ? 0.2 : 0
  const total = subtotal * (1 - discountRate)

  if (loading) return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-white">Загрузка...</div>

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Header />
      <div className="container mx-auto pt-32 px-6 max-w-5xl">
        <h1 className="text-4xl font-bold italic mb-10 tracking-tighter">Корзина</h1>
        
        {items.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="bg-white/5 border border-white/10 p-6 rounded-[24px] flex justify-between items-center backdrop-blur-sm hover:border-white/20 transition-all">
                  <div>
                    <h3 className="font-bold text-lg">{item.services?.title}</h3>
                    <p className="text-blue-500 font-light">${item.services?.price}</p>
                  </div>
                  <button 
                    onClick={() => removeItem(item.id)} 
                    className="p-4 text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded-2xl transition-all active:scale-90"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-white/5 border border-white/10 p-8 rounded-[32px] h-fit sticky top-32 shadow-2xl shadow-black">
              <h2 className="text-xl font-bold mb-6">Итог заказа</h2>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between text-gray-400">
                  <span>Сумма:</span>
                  <span>${subtotal}</span>
                </div>
                <div className="flex justify-between text-green-500 font-bold">
                  <span className="flex items-center gap-1"><Sparkles size={14}/> Скидка {tier}:</span>
                  <span>-{(subtotal * discountRate).toFixed(2)}</span>
                </div>
                <div className="pt-4 border-t border-white/10 flex justify-between text-2xl font-bold">
                  <span>Всего:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <button className="w-full bg-blue-600 hover:bg-blue-500 mt-8 py-4 rounded-2xl font-bold transition-all active:scale-95 shadow-lg shadow-blue-600/20">
                Оформить доступ
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center py-20 bg-white/[0.02] border border-dashed border-white/10 rounded-[40px]">
            <ShoppingBag className="mx-auto mb-4 text-gray-700" size={48} />
            <p className="text-gray-500 mb-6">Ваша корзина пока пуста</p>
            <Link href="/services" className="text-blue-500 hover:underline">Вернуться к услугам</Link>
          </div>
        )}
      </div>
    </div>
  )
}