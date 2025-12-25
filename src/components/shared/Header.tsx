"use client"
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ShoppingCart, Heart, User } from 'lucide-react'
import { supabase } from '@/lib/supabase' 
import { useEffect, useState } from 'react'
import { User as SupabaseUser, Session } from '@supabase/supabase-js'

export const Header = () => {
  const [user, setUser] = useState<SupabaseUser | null>(null)

  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      setUser(session?.user ?? null)
    }

    getSession()

    // добавляем типы (_event: string, session: Session | null)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event: string, session: Session | null) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/50 backdrop-blur-xl"
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tighter text-white">
          IT.SERVICE <span className="text-blue-500">DESK</span>
        </Link>

        <div className="flex items-center gap-5">
          {user ? (
            <div className="flex items-center gap-5 text-white">
              <Link href="/wishlist" className="text-gray-400 hover:text-white transition-colors"><Heart size={20} /></Link>
              <Link href="/cart" className="text-gray-400 hover:text-white transition-colors"><ShoppingCart size={20} /></Link>
              <Link href="/profile" className="flex items-center gap-2 border border-white/10 px-4 py-2 rounded-full text-sm hover:bg-white/5 transition-all">
                <User size={18} /> Профиль
              </Link>
            </div>
          ) : (
            <Link href="/login" className="text-sm bg-white text-black px-6 py-2.5 rounded-full font-semibold hover:bg-gray-200 transition-all">
              Войти
            </Link>
          )}
        </div>
      </div>
    </motion.header>
  )
}