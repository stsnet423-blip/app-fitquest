"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Dumbbell, Target, Calendar, Activity, LogOut, User, Apple, Heart, Trophy, Clock } from "lucide-react"

type QuizResponse = {
  id: string
  goal: string
  currently_training: string
  weekly_frequency: string
  experience_level: string
  training_types: string[]
  training_location: string
  session_duration: string
  age: number
  height: number
  weight: number
  target_weight: number
  dietary_restrictions: string
  dietary_restrictions_details?: string
  dietary_preferences: string[]
  dietary_preferences_other?: string
  health_conditions: string
  health_conditions_details?: string
  supplements: string
  supplements_details?: string
  hobbies?: string
  motivation: string[]
  motivation_other?: string
  main_difficulty: string
  main_difficulty_other?: string
}

type Profile = {
  name: string
  email?: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [userData, setUserData] = useState<QuizResponse | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)

  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        router.push('/login')
        return
      }

      // Buscar dados do perfil
      const { data: profileData } = await supabase
        .from('profiles')
        .select('name')
        .eq('id', user.id)
        .single()

      if (profileData) {
        setProfile({ name: profileData.name, email: user.email })
      }

      // Buscar respostas do quiz
      const { data: quizData } = await supabase
        .from('quiz_responses')
        .select('*')
        .eq('user_id', user.id)
        .single()

      if (quizData) {
        setUserData(quizData)
      } else {
        router.push('/')
      }
    } catch (error) {
      console.error('Erro ao carregar dados:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  const getGoalLabel = (goal: string) => {
    const goals: Record<string, string> = {
      'emagrecer': '🔥 Emagrecer',
      'ganhar-massa': '💪 Ganhar massa muscular',
      'manter': '⚖️ Manter o peso',
      'resistencia': '🏃 Aumentar resistência',
      'saude-geral': '❤️ Melhorar saúde geral'
    }
    return goals[goal] || goal
  }

  const getDifficultyLabel = (difficulty: string) => {
    const difficulties: Record<string, string> = {
      'motivacao': '💪 Manter a motivação',
      'planejamento': '📋 Planejamento de refeições',
      'lesoes': '🤕 Enfrentar lesões',
      'tempo': '⏰ Falta de tempo'
    }
    return difficulties[difficulty] || difficulty
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] text-white flex items-center justify-center">
        <div className="text-center">
          <Dumbbell className="w-16 h-16 text-[#800080] animate-pulse mx-auto mb-4" />
          <p className="text-gray-400">Carregando seu dashboard...</p>
        </div>
      </div>
    )
  }

  if (!userData) {
    return null
  }

  const weightDiff = userData.target_weight - userData.weight
  const bmi = (userData.weight / ((userData.height / 100) ** 2)).toFixed(1)

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Dumbbell className="w-10 h-10 text-[#800080]" />
            <h1 className="text-3xl md:text-4xl font-bold font-inter">
              Fit<span className="text-[#800080]">Quest</span>
            </h1>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="border-gray-700 text-white hover:bg-gray-800"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sair
          </Button>
        </div>

        {/* Welcome */}
        <div className="bg-gradient-to-r from-[#800080] to-[#A020F0] rounded-2xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-2">
            <User className="w-6 h-6" />
            <h2 className="text-2xl font-bold">Olá, {profile?.name}!</h2>
          </div>
          <p className="text-white/80">Bem-vindo ao seu painel personalizado</p>
          {profile?.email && (
            <p className="text-white/60 text-sm mt-1">{profile.email}</p>
          )}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-[#1A1A1A] rounded-xl p-6 border border-gray-800 hover:border-[#800080] transition-all">
            <div className="flex items-center gap-3 mb-2">
              <Target className="w-5 h-5 text-[#800080]" />
              <h3 className="text-gray-400 text-sm">Meta Principal</h3>
            </div>
            <p className="text-xl font-bold">{getGoalLabel(userData.goal)}</p>
          </div>

          <div className="bg-[#1A1A1A] rounded-xl p-6 border border-gray-800 hover:border-[#800080] transition-all">
            <div className="flex items-center gap-3 mb-2">
              <Activity className="w-5 h-5 text-[#800080]" />
              <h3 className="text-gray-400 text-sm">Nível</h3>
            </div>
            <p className="text-xl font-bold capitalize">{userData.experience_level}</p>
          </div>

          <div className="bg-[#1A1A1A] rounded-xl p-6 border border-gray-800 hover:border-[#800080] transition-all">
            <div className="flex items-center gap-3 mb-2">
              <Calendar className="w-5 h-5 text-[#800080]" />
              <h3 className="text-gray-400 text-sm">Frequência</h3>
            </div>
            <p className="text-xl font-bold">{userData.weekly_frequency}</p>
          </div>

          <div className="bg-[#1A1A1A] rounded-xl p-6 border border-gray-800 hover:border-[#800080] transition-all">
            <div className="flex items-center gap-3 mb-2">
              <Clock className="w-5 h-5 text-[#800080]" />
              <h3 className="text-gray-400 text-sm">Duração</h3>
            </div>
            <p className="text-xl font-bold">{userData.session_duration}</p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Body Stats */}
          <div className="bg-[#1A1A1A] rounded-xl p-6 border border-gray-800">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-[#800080]" />
              Dados Corporais
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Idade</span>
                <span className="font-bold">{userData.age} anos</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Altura</span>
                <span className="font-bold">{userData.height} cm</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Peso Atual</span>
                <span className="font-bold">{userData.weight} kg</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Peso Meta</span>
                <span className="font-bold text-[#800080]">{userData.target_weight} kg</span>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-gray-800">
                <span className="text-gray-400">IMC</span>
                <span className="font-bold">{bmi}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Diferença para Meta</span>
                <span className={`font-bold ${weightDiff > 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {weightDiff > 0 ? '+' : ''}{weightDiff.toFixed(1)} kg
                </span>
              </div>
            </div>
          </div>

          {/* Training Preferences */}
          <div className="bg-[#1A1A1A] rounded-xl p-6 border border-gray-800">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Dumbbell className="w-5 h-5 text-[#800080]" />
              Preferências de Treino
            </h3>
            <div className="space-y-4">
              <div>
                <span className="text-gray-400 text-sm">Tipos de treino</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {userData.training_types.map((type, index) => (
                    <span
                      key={index}
                      className="bg-[#800080]/20 text-[#A020F0] px-3 py-1 rounded-full text-sm capitalize"
                    >
                      {type}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-gray-400 text-sm">Local de treino</span>
                <p className="font-bold mt-1 capitalize">{userData.training_location}</p>
              </div>
              <div>
                <span className="text-gray-400 text-sm">Treina atualmente?</span>
                <p className="font-bold mt-1 capitalize">{userData.currently_training}</p>
              </div>
            </div>
          </div>

          {/* Dietary Info */}
          <div className="bg-[#1A1A1A] rounded-xl p-6 border border-gray-800">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Apple className="w-5 h-5 text-[#800080]" />
              Informações Alimentares
            </h3>
            <div className="space-y-4">
              <div>
                <span className="text-gray-400 text-sm">Restrições alimentares</span>
                <p className="font-bold mt-1 capitalize">{userData.dietary_restrictions}</p>
                {userData.dietary_restrictions === 'sim' && userData.dietary_restrictions_details && (
                  <p className="text-sm text-gray-400 mt-1">{userData.dietary_restrictions_details}</p>
                )}
              </div>
              <div>
                <span className="text-gray-400 text-sm">Preferências alimentares</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {userData.dietary_preferences.map((pref, index) => (
                    <span
                      key={index}
                      className="bg-[#800080]/20 text-[#A020F0] px-3 py-1 rounded-full text-sm capitalize"
                    >
                      {pref === 'outro' && userData.dietary_preferences_other 
                        ? userData.dietary_preferences_other 
                        : pref}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-gray-400 text-sm">Suplementos</span>
                <p className="font-bold mt-1 capitalize">{userData.supplements}</p>
                {userData.supplements === 'sim' && userData.supplements_details && (
                  <p className="text-sm text-gray-400 mt-1">{userData.supplements_details}</p>
                )}
              </div>
            </div>
          </div>

          {/* Health & Motivation */}
          <div className="bg-[#1A1A1A] rounded-xl p-6 border border-gray-800">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Heart className="w-5 h-5 text-[#800080]" />
              Saúde & Motivação
            </h3>
            <div className="space-y-4">
              <div>
                <span className="text-gray-400 text-sm">Condições de saúde</span>
                <p className="font-bold mt-1 capitalize">{userData.health_conditions}</p>
                {userData.health_conditions === 'sim' && userData.health_conditions_details && (
                  <p className="text-sm text-gray-400 mt-1">{userData.health_conditions_details}</p>
                )}
              </div>
              <div>
                <span className="text-gray-400 text-sm">Motivação</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {userData.motivation.map((mot, index) => (
                    <span
                      key={index}
                      className="bg-[#800080]/20 text-[#A020F0] px-3 py-1 rounded-full text-sm capitalize"
                    >
                      {mot === 'outros' && userData.motivation_other 
                        ? userData.motivation_other 
                        : mot}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-gray-400 text-sm">Principal dificuldade</span>
                <p className="font-bold mt-1">
                  {userData.main_difficulty === 'outro' && userData.main_difficulty_other
                    ? userData.main_difficulty_other
                    : getDifficultyLabel(userData.main_difficulty)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Hobbies Section */}
        {userData.hobbies && (
          <div className="bg-[#1A1A1A] rounded-xl p-6 border border-gray-800 mb-8">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-[#800080]" />
              Hobbies e Interesses
            </h3>
            <p className="text-gray-300">{userData.hobbies}</p>
          </div>
        )}

        {/* Action Card */}
        <div className="bg-gradient-to-r from-[#800080]/20 to-[#A020F0]/20 border border-[#800080]/30 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-2">Seu plano está sendo preparado! 🎯</h3>
          <p className="text-gray-400 mb-6">
            Com base nas suas respostas detalhadas, estamos criando um plano personalizado para você alcançar seus objetivos.
          </p>
          <Button className="bg-gradient-to-r from-[#800080] to-[#A020F0] hover:from-[#9000A0] hover:to-[#B030FF]">
            Ver Plano Completo
          </Button>
        </div>
      </div>
    </div>
  )
}
