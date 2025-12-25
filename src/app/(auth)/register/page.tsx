// src/app/(auth)/register/page.tsx
"use client"
import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const router = useRouter()

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } }
    })
    if (error) alert(error.message)
    else router.push('/login')
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-white">
      <form onSubmit={handleRegister} className="bg-white/5 p-10 rounded-[40px] border border-white/10 w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold mb-6 text-center">Регистрация</h1>
        <input type="text" placeholder="Имя" className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4" onChange={(e) => setFullName(e.target.value)} />
        <input type="email" placeholder="Email" className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4" onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Пароль" className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4" onChange={(e) => setPassword(e.target.value)} />
        <button className="w-full bg-blue-600 py-4 rounded-2xl font-bold">Создать аккаунт</button>
      </form>
    </div>
  )
}