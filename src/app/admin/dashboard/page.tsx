"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { 
  Shield, 
  Users, 
  Activity, 
  TrendingUp, 
  LogOut,
  UserCheck,
  UserX,
  Calendar,
  Target,
  Dumbbell
} from "lucide-react"

type UserStats = {
  totalUsers: number
  activeUsers: number
  inactiveUsers: number
  completedQuizzes: number
  averageAge: number
  mostCommonGoal: string
}

type User = {
  id: string
  name: string
  email: string
  created_at: string
  has_quiz: boolean
  goal?: string
  age?: number
}

export default function AdminDashboard() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState<UserStats>({
    totalUsers: 0,
    activeUsers: 0,
    inactiveUsers: 0,
    completedQuizzes: 0,
    averageAge: 0,
    mostCommonGoal: ""
  })
  const [users, setUsers] = useState<User[]>([])
  const [adminEmail, setAdminEmail] = useState("")

  useEffect(() => {
    checkAdminAuth()
    loadDashboardData()
  }, [])

  const checkAdminAuth = () => {
    const session = localStorage.getItem('admin_session')
    if (!session) {
      router.push('/admin/login')
      return
    }
    
    const adminData = JSON.parse(session)
    setAdminEmail(adminData.email)
  }

  const loadDashboardData = async () => {
    try {
      // Buscar todos os usuários
      const { data: profiles, error: profilesError } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false })

      if (profilesError) throw profilesError

      // Buscar respostas do quiz
      const { data: quizzes, error: quizzesError } = await supabase
        .from('quiz_responses')
        .select('*')

      if (quizzesError) throw quizzesError

      // Buscar usuários autenticados
      const { data: authUsers } = await supabase.auth.admin.listUsers()

      // Processar dados
      const totalUsers = profiles?.length || 0
      const completedQuizzes = quizzes?.length || 0
      const activeUsers = completedQuizzes
      const inactiveUsers = totalUsers - activeUsers

      // Calcular idade média
      const ages = quizzes?.map(q => q.age).filter(Boolean) || []
      const averageAge = ages.length > 0 
        ? Math.round(ages.reduce((a, b) => a + b, 0) / ages.length)
        : 0

      // Meta mais comum
      const goals = quizzes?.map(q => q.goal) || []
      const goalCounts: Record<string, number> = {}
      goals.forEach(goal => {
        goalCounts[goal] = (goalCounts[goal] || 0) + 1
      })
      const mostCommonGoal = Object.keys(goalCounts).length > 0
        ? Object.entries(goalCounts).sort((a, b) => b[1] - a[1])[0][0]
        : "N/A"

      setStats({
        totalUsers,
        activeUsers,
        inactiveUsers,
        completedQuizzes,
        averageAge,
        mostCommonGoal
      })

      // Montar lista de usuários com informações do quiz
      const usersWithQuiz = profiles?.map(profile => {
        const quiz = quizzes?.find(q => q.user_id === profile.id)
        const authUser = authUsers?.users.find(u => u.id === profile.id)
        
        return {
          id: profile.id,
          name: profile.name,
          email: authUser?.email || "N/A",
          created_at: profile.created_at,
          has_quiz: !!quiz,
          goal: quiz?.goal,
          age: quiz?.age
        }
      }) || []

      setUsers(usersWithQuiz)
    } catch (error) {
      console.error('Erro ao carregar dados:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('admin_session')
    router.push('/admin/login')
  }

  const getGoalLabel = (goal: string) => {
    const labels: Record<string, string> = {
      'emagrecer': '🔥 Emagrecer',
      'ganhar-massa': '💪 Ganhar Massa',
      'manter': '⚖️ Manter Peso',
      'resistencia': '🏃 Resistência',
      'saude-geral': '❤️ Saúde Geral'
    }
    return labels[goal] || goal
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] text-white flex items-center justify-center">
        <div className="text-center">
          <Activity className="w-12 h-12 text-[#800080] animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Carregando dados...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-[#800080]" />
            <div>
              <h1 className="text-3xl md:text-4xl font-bold font-inter">
                Painel <span className="text-[#800080]">Administrativo</span>
              </h1>
              <p className="text-gray-400 text-sm mt-1">
                Logado como: {adminEmail}
              </p>
            </div>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="border-gray-700 text-white hover:bg-red-500/10 hover:border-red-500 hover:text-red-500"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sair
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="bg-[#1A1A1A] border-gray-800 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Total de Usuários</p>
                <p className="text-3xl font-bold">{stats.totalUsers}</p>
              </div>
              <Users className="w-10 h-10 text-[#800080]" />
            </div>
          </Card>

          <Card className="bg-[#1A1A1A] border-gray-800 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Usuários Ativos</p>
                <p className="text-3xl font-bold text-green-500">{stats.activeUsers}</p>
              </div>
              <UserCheck className="w-10 h-10 text-green-500" />
            </div>
          </Card>

          <Card className="bg-[#1A1A1A] border-gray-800 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Usuários Inativos</p>
                <p className="text-3xl font-bold text-orange-500">{stats.inactiveUsers}</p>
              </div>
              <UserX className="w-10 h-10 text-orange-500" />
            </div>
          </Card>

          <Card className="bg-[#1A1A1A] border-gray-800 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Quiz Completos</p>
                <p className="text-3xl font-bold text-[#800080]">{stats.completedQuizzes}</p>
              </div>
              <TrendingUp className="w-10 h-10 text-[#800080]" />
            </div>
          </Card>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <Card className="bg-[#1A1A1A] border-gray-800 p-6">
            <div className="flex items-center gap-4">
              <Calendar className="w-8 h-8 text-[#800080]" />
              <div>
                <p className="text-gray-400 text-sm">Idade Média dos Usuários</p>
                <p className="text-2xl font-bold">{stats.averageAge} anos</p>
              </div>
            </div>
          </Card>

          <Card className="bg-[#1A1A1A] border-gray-800 p-6">
            <div className="flex items-center gap-4">
              <Target className="w-8 h-8 text-[#800080]" />
              <div>
                <p className="text-gray-400 text-sm">Meta Mais Comum</p>
                <p className="text-2xl font-bold">{getGoalLabel(stats.mostCommonGoal)}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Users Table */}
        <Card className="bg-[#1A1A1A] border-gray-800 p-6">
          <div className="flex items-center gap-3 mb-6">
            <Dumbbell className="w-6 h-6 text-[#800080]" />
            <h2 className="text-2xl font-bold">Lista de Usuários</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left py-3 px-4 text-gray-400 font-medium">Nome</th>
                  <th className="text-left py-3 px-4 text-gray-400 font-medium">E-mail</th>
                  <th className="text-left py-3 px-4 text-gray-400 font-medium">Status</th>
                  <th className="text-left py-3 px-4 text-gray-400 font-medium">Meta</th>
                  <th className="text-left py-3 px-4 text-gray-400 font-medium">Idade</th>
                  <th className="text-left py-3 px-4 text-gray-400 font-medium">Cadastro</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b border-gray-800 hover:bg-[#0D0D0D] transition-colors">
                    <td className="py-4 px-4">{user.name}</td>
                    <td className="py-4 px-4 text-gray-400">{user.email}</td>
                    <td className="py-4 px-4">
                      {user.has_quiz ? (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-sm">
                          <UserCheck className="w-3 h-3" />
                          Ativo
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-orange-500/10 text-orange-500 text-sm">
                          <UserX className="w-3 h-3" />
                          Inativo
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      {user.goal ? getGoalLabel(user.goal) : "-"}
                    </td>
                    <td className="py-4 px-4 text-gray-400">
                      {user.age ? `${user.age} anos` : "-"}
                    </td>
                    <td className="py-4 px-4 text-gray-400">
                      {new Date(user.created_at).toLocaleDateString('pt-BR')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {users.length === 0 && (
              <div className="text-center py-12 text-gray-400">
                <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Nenhum usuário cadastrado ainda</p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
