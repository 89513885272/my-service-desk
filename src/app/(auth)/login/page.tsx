// src/app/(auth)/login/page.tsx
"use client"
import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      alert("ошибка входа: " + error.message)
    } else {
      router.push('/profile')
      router.refresh()
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white/5 p-10 rounded-[40px] border border-white/10 backdrop-blur-xl"
      >
        <h1 className="text-3xl font-bold text-white mb-8 tracking-tighter italic text-center">Вход в систему</h1>
        
        <form onSubmit={handleLogin} className="space-y-5">
          <input 
            type="email" 
            placeholder="Email"
            className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-blue-500 outline-none transition-all"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input 
            type="password" 
            placeholder="Пароль"
            className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-blue-500 outline-none transition-all"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button 
            disabled={loading}
            className="w-full bg-white text-black font-bold py-4 rounded-2xl hover:bg-gray-200 transition-all active:scale-[0.98]"
          >
            {loading ? 'ЗАГРУЗКА...' : 'ВОЙТИ'}
          </button>
        </form>
        
        <p className="text-center text-gray-500 mt-8 text-sm">
          нет аккаунта? <Link href="/register" className="text-white hover:underline">создать профиль</Link>
        </p>
      </motion.div>
    </div>
  )
}