"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Shield, Mail, Lock } from "lucide-react"

export default function AdminLoginPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      // Buscar admin pelo email
      const { data: admin, error: queryError } = await supabase
        .from('admins')
        .select('*')
        .eq('email', formData.email)
        .maybeSingle()

      if (queryError) {
        setError("Erro ao verificar credenciais")
        setLoading(false)
        return
      }

      if (!admin) {
        setError("E-mail ou senha incorretos")
        setLoading(false)
        return
      }

      // Verificar senha (comparação direta com password_hash)
      if (admin.password_hash !== formData.password) {
        setError("E-mail ou senha incorretos")
        setLoading(false)
        return
      }

      // Admin autenticado com sucesso - acesso direto sem verificação de e-mail
      localStorage.setItem('admin_session', JSON.stringify({
        id: admin.id,
        email: admin.email,
        loginTime: new Date().toISOString(),
        verified: true // Admin sempre verificado
      }))

      // Redirecionar imediatamente para o dashboard
      router.push('/admin/dashboard')
    } catch (err: any) {
      setError("Erro ao processar login. Tente novamente.")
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
            <Shield className="w-10 h-10 text-[#800080]" />
            <h1 className="text-4xl md:text-5xl font-bold font-inter">
              Admin <span className="text-[#800080]">Panel</span>
            </h1>
          </div>
          <p className="text-gray-400 text-lg">
            Acesso direto - sem verificação de e-mail
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-[#1A1A1A] rounded-2xl p-8 shadow-2xl border border-gray-800">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-400 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                E-mail
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="adimim/423@gmail.com"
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
              {loading ? "Entrando..." : "Entrar como Admin"}
            </Button>
          </form>

          {/* Info adicional */}
          <div className="mt-6 pt-6 border-t border-gray-800">
            <p className="text-xs text-gray-500 text-center">
              🔓 Acesso administrativo direto - sem necessidade de verificação de e-mail
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
