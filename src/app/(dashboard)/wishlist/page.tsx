"use client"
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Header } from '@/components/shared/Header'
import { Heart, ShoppingCart, X } from 'lucide-react'

export default function WishlistPage() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchWishlist()
  }, [])

  const fetchWishlist = async () => {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) return

    const { data } = await supabase
      .from('wishlist')
      .select(`id, services(id, title, price, description)`)
      .eq('user_id', session.user.id)

    if (data) setItems(data)
    setLoading(false)
  }

  const removeFromWishlist = async (id: string) => {
    const { error } = await supabase.from('wishlist').delete().eq('id', id)
    if (!error) {
      setItems(prev => prev.filter(item => item.id !== id))
    }
  }

  const moveToCart = async (serviceId: string, wishlistId: string) => {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) return

    // Добавляем в корзину
    const { error: cartErr } = await supabase.from('cart').insert({ 
      user_id: session.user.id, 
      service_id: serviceId 
    })

    if (!cartErr) {
      // Удаляем из вишлиста
      removeFromWishlist(wishlistId)
      alert("Перенесено в корзину!")
    }
  }

  if (loading) return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-white">Загрузка...</div>

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Header />
      <div className="container mx-auto pt-32 px-6 max-w-6xl">
        <h1 className="text-4xl font-bold italic mb-10 tracking-tighter">Избранное</h1>
        
        {items.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {items.map((item) => (
              <div key={item.id} className="bg-white/5 border border-white/10 p-8 rounded-[32px] flex justify-between items-start group hover:bg-white/[0.07] transition-all">
                <div className="max-w-[70%]">
                  <h3 className="text-xl font-bold mb-2">{item.services?.title}</h3>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-1">{item.services?.description}</p>
                  <p className="text-blue-400 font-bold">${item.services?.price}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <button 
                    onClick={() => removeFromWishlist(item.id)}
                    className="p-3 bg-white/5 rounded-xl hover:text-red-500 transition-all"
                  >
                    <X size={20} />
                  </button>
                  <button 
                    onClick={() => moveToCart(item.services?.id, item.id)}
                    className="p-3 bg-blue-600 rounded-xl hover:bg-blue-500 transition-all active:scale-90"
                  >
                    <ShoppingCart size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-white/5 rounded-[40px]">
            <p className="text-gray-600 italic">Тут пока пусто. Добавьте что-нибудь, нажав на сердечко в каталоге.</p>
          </div>
        )}
      </div>
    </div>
  )
}