"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dumbbell, Mail, Lock, User } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [isLogin, setIsLogin] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: ""
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      if (isLogin) {
        // Login
        const { data, error } = await supabase.auth.signInWithPassword({
          email: formData.email,
          password: formData.password,
        })

        if (error) throw error

        // Verificar se usuário já completou o quiz
        const { data: quizData } = await supabase
          .from('quiz_responses')
          .select('*')
          .eq('user_id', data.user.id)
          .single()

        if (quizData) {
          router.push('/dashboard')
        } else {
          router.push('/')
        }
      } else {
        // Cadastro - verificar se já existe tentativa recente
        const lastAttemptKey = 'last_signup_attempt'
        const lastAttempt = localStorage.getItem(lastAttemptKey)
        const now = Date.now()
        
        if (lastAttempt) {
          const timeDiff = now - parseInt(lastAttempt)
          if (timeDiff < 60000) { // 60 segundos
            const secondsLeft = Math.ceil((60000 - timeDiff) / 1000)
            setError(`Por favor, aguarde ${secondsLeft} segundos antes de tentar novamente.`)
            setLoading(false)
            return
          }
        }

        // Registrar tentativa
        localStorage.setItem(lastAttemptKey, now.toString())

        const { data, error } = await supabase.auth.signUp({
          email: formData.email,
          password: formData.password,
          options: {
            data: {
              name: formData.name
            }
          }
        })

        if (error) {
          // Limpar tentativa se houver erro
          localStorage.removeItem(lastAttemptKey)
          throw error
        }

        // Criar perfil - verificar se já existe antes
        if (data.user) {
          // Verificar se perfil já existe
          const { data: existingProfile } = await supabase
            .from('profiles')
            .select('id')
            .eq('id', data.user.id)
            .single()

          // Só criar se não existir
          if (!existingProfile) {
            const { error: profileError } = await supabase.from('profiles').insert({
              id: data.user.id,
              name: formData.name,
            })

            if (profileError && profileError.code !== '23505') {
              // Ignora erro de duplicação (23505), mas loga outros erros
              console.error('Erro ao criar perfil:', profileError)
            }
          }

          // Redirecionar para o quiz
          router.push('/')
        }
      }
    } catch (err: any) {
      // Mensagens de erro mais amigáveis (sem logar erro técnico no console)
      if (err.message?.includes('security purposes')) {
        setError("Por favor, aguarde alguns segundos antes de tentar novamente.")
      } else if (err.message?.includes('already registered')) {
        setError("Este e-mail já está cadastrado. Tente fazer login.")
      } else if (err.message?.includes('Invalid login')) {
        setError("E-mail ou senha incorretos.")
      } else {
        setError(err.message || "Ocorreu um erro. Tente novamente.")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Dumbbell className="w-10 h-10 text-[#800080]" />
            <h1 className="text-4xl md:text-5xl font-bold font-inter">
              Fit<span className="text-[#800080]">Quest</span>
            </h1>
          </div>
          <p className="text-gray-400 text-lg">
            {isLogin ? "Bem-vindo de volta!" : "Comece sua jornada fitness"}
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-[#1A1A1A] rounded-2xl p-8 shadow-2xl border border-gray-800">
          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <div className="space-y-2">
                <Label htmlFor="name" className="text-gray-400 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Nome completo
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Seu nome"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required={!isLogin}
                  className="bg-[#0D0D0D] border-gray-700 text-white focus:border-[#800080] focus:ring-[#800080]"
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-400 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                E-mail
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="bg-[#0D0D0D] border-gray-700 text-white focus:border-[#800080] focus:ring-[#800080]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-400 flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Senha
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
                minLength={6}
                className="bg-[#0D0D0D] border-gray-700 text-white focus:border-[#800080] focus:ring-[#800080]"
              />
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#800080] to-[#A020F0] hover:from-[#9000A0] hover:to-[#B030FF] disabled:opacity-50"
            >
              {loading ? "Carregando..." : isLogin ? "Entrar" : "Criar conta"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => {
                setIsLogin(!isLogin)
                setError("")
              }}
              className="text-[#800080] hover:text-[#A020F0] transition-colors"
            >
              {isLogin ? "Não tem conta? Cadastre-se" : "Já tem conta? Faça login"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
