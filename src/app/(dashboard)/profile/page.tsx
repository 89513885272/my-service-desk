// src/app/(dashboard)/profile/page.tsx
"use client"
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { motion } from 'framer-motion'
import { User, Mail, Shield, LogOut, CheckCircle, ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function ProfilePage() {
  const [loading, setLoading] = useState(true)
  const [profile, setProfile] = useState<any>(null)
  const [fullName, setFullName] = useState('')
  const [message, setMessage] = useState({ type: '', text: '' })
  const router = useRouter()

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) {
      router.push('/login')
      return
    }

    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', session.user.id)
      .single()

    if (data) {
      setProfile(data)
      setFullName(data.full_name || '')
    }
    setLoading(false)
  }

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage({ type: '', text: '' })
    
    const { error } = await supabase
      .from('profiles')
      .update({ full_name: fullName })
      .eq('id', profile.id)

    if (error) {
      setMessage({ type: 'error', text: 'ошибка при обновлении' })
    } else {
      setMessage({ type: 'success', text: 'данные успешно обновлены' })
      fetchProfile()
    }
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  if (loading) return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-white">загрузка...</div>

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-20 pb-20 px-4">
      <div className="container mx-auto max-w-4xl">
        
        {/* Кнопка возврата на главную */}
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-gray-500 hover:text-white transition-colors group"
          >
            <div className="p-2 rounded-full border border-white/5 group-hover:border-white/20">
              <ArrowLeft size={16} />
            </div>
            <span className="text-sm font-medium tracking-wide">Вернуться на главную</span>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Левая колонка: IT-статус */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/5 border border-white/10 rounded-[32px] p-8 flex flex-col items-center text-center backdrop-blur-sm"
          >
            <div className="relative mb-6">
               <div className="w-24 h-24 bg-blue-600/10 rounded-full flex items-center justify-center border border-blue-500/20">
                <Shield className="text-blue-500" size={40} />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-4 border-[#0a0a0a] flex items-center justify-center">
                 <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
              </div>
            </div>

            <h2 className="text-xl font-bold text-white mb-1 tracking-tight">{profile?.tier || 'Standard'}</h2>
            <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-6">User Level</p>
            
            <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden mb-8">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(((profile?.tickets_count || 0) / 10) * 100, 100)}%` }}
                className="bg-blue-600 h-full"
              />
            </div>

            <button 
              onClick={handleSignOut}
              className="mt-auto w-full flex items-center justify-center gap-2 bg-red-500/10 text-red-500 hover:bg-red-500/20 py-3 rounded-2xl text-xs font-bold transition-all"
            >
              <LogOut size={14} /> ВЫЙТИ
            </button>
          </motion.div>

          {/* Правая колонка: Форма */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="md:col-span-2 bg-white/5 border border-white/10 rounded-[32px] p-8 backdrop-blur-sm"
          >
            <h3 className="text-2xl font-bold text-white mb-8 tracking-tight italic">Настройки профиля</h3>
            
            <form onSubmit={handleUpdateProfile} className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-gray-500 ml-4 mb-2 block">Ваше имя</label>
                  <div className="relative group">
                    <User className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-blue-500 transition-colors" size={18} />
                    <input 
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-black/40 border border-white/5 rounded-2xl pl-12 pr-5 py-4 text-white focus:border-blue-500/50 transition-all outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-widest text-gray-500 ml-4 mb-2 block">Email адрес</label>
                  <div className="relative opacity-40">
                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                    <input 
                      type="email"
                      value={profile?.email}
                      readOnly
                      className="w-full bg-black/40 border border-white/5 rounded-2xl pl-12 pr-5 py-4 text-white cursor-not-allowed"
                    />
                  </div>
                </div>
              </div>

              {message.text && (
                <div className={`p-4 rounded-2xl text-xs flex items-center gap-3 ${
                  message.type === 'success' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                }`}>
                  <CheckCircle size={14} /> {message.text}
                </div>
              )}

              <button className="w-full md:w-auto bg-white text-black px-10 py-4 rounded-2xl font-bold text-xs uppercase tracking-[0.1em] hover:bg-gray-200 transition-all active:scale-95">
                Сохранить данные
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  )
}