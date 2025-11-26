"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { User, ChevronLeft, Edit, Save, Trophy, TrendingUp, Target, Calendar } from "lucide-react"
import Link from "next/link"

export default function Perfil() {
  const [isEditing, setIsEditing] = useState(false)
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    age: "",
    height: "",
    weight: "",
    goal: "",
    weeklyFrequency: "",
    dietaryPreferences: ""
  })

  useEffect(() => {
    const storedData = localStorage.getItem('fitquest-user')
    if (storedData) {
      setUserData(JSON.parse(storedData))
    }
  }, [])

  const handleSave = () => {
    localStorage.setItem('fitquest-user', JSON.stringify(userData))
    setIsEditing(false)
  }

  const achievements = [
    { icon: "🔥", title: "Sequência de 7 dias", unlocked: true },
    { icon: "💪", title: "10 treinos completos", unlocked: true },
    { icon: "⭐", title: "Primeira semana", unlocked: true },
    { icon: "🎯", title: "Meta mensal atingida", unlocked: true },
    { icon: "👑", title: "30 dias consecutivos", unlocked: false },
    { icon: "🏆", title: "100 treinos", unlocked: false },
    { icon: "💎", title: "Mestre FitQuest", unlocked: false },
    { icon: "🚀", title: "1 ano de treino", unlocked: false }
  ]

  const stats = [
    { label: "Treinos Totais", value: "24", icon: TrendingUp },
    { label: "Dias Ativos", value: "18", icon: Calendar },
    { label: "Meta Atual", value: "75%", icon: Target },
    { label: "Conquistas", value: "4/8", icon: Trophy }
  ]

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-[#1A1A1A]">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="icon" className="hover:bg-gray-800">
                  <ChevronLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div className="flex items-center gap-2">
                <User className="w-8 h-8 text-[#800080]" />
                <h1 className="text-2xl md:text-3xl font-bold">
                  Fit<span className="text-[#800080]">Quest</span>
                </h1>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              Meu <span className="text-[#800080]">Perfil</span>
            </h2>
            <p className="text-gray-400 text-lg">Gerencie suas informações e progresso</p>
          </div>
          <Button
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            className="bg-gradient-to-r from-[#800080] to-[#A020F0] hover:from-[#9000A0] hover:to-[#B030FF]"
          >
            {isEditing ? (
              <>
                <Save className="w-4 h-4 mr-2" />
                Salvar
              </>
            ) : (
              <>
                <Edit className="w-4 h-4 mr-2" />
                Editar
              </>
            )}
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Info Card */}
            <Card className="bg-[#1A1A1A] border-gray-800 p-6">
              <h3 className="text-xl font-bold mb-6">Informações Pessoais</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-gray-400">Nome Completo</Label>
                  <Input
                    id="name"
                    value={userData.name}
                    onChange={(e) => setUserData({...userData, name: e.target.value})}
                    disabled={!isEditing}
                    className="bg-[#0D0D0D] border-gray-800 text-white disabled:opacity-70"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-400">E-mail</Label>
                  <Input
                    id="email"
                    type="email"
                    value={userData.email}
                    onChange={(e) => setUserData({...userData, email: e.target.value})}
                    disabled={!isEditing}
                    className="bg-[#0D0D0D] border-gray-800 text-white disabled:opacity-70"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="age" className="text-gray-400">Idade</Label>
                  <Input
                    id="age"
                    type="number"
                    value={userData.age}
                    onChange={(e) => setUserData({...userData, age: e.target.value})}
                    disabled={!isEditing}
                    className="bg-[#0D0D0D] border-gray-800 text-white disabled:opacity-70"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="height" className="text-gray-400">Altura (cm)</Label>
                  <Input
                    id="height"
                    type="number"
                    value={userData.height}
                    onChange={(e) => setUserData({...userData, height: e.target.value})}
                    disabled={!isEditing}
                    className="bg-[#0D0D0D] border-gray-800 text-white disabled:opacity-70"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight" className="text-gray-400">Peso (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    value={userData.weight}
                    onChange={(e) => setUserData({...userData, weight: e.target.value})}
                    disabled={!isEditing}
                    className="bg-[#0D0D0D] border-gray-800 text-white disabled:opacity-70"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="goal" className="text-gray-400">Meta</Label>
                  <Input
                    id="goal"
                    value={userData.goal}
                    disabled={!isEditing}
                    className="bg-[#0D0D0D] border-gray-800 text-white disabled:opacity-70"
                  />
                </div>
              </div>
            </Card>

            {/* Preferences Card */}
            <Card className="bg-[#1A1A1A] border-gray-800 p-6">
              <h3 className="text-xl font-bold mb-6">Preferências</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="frequency" className="text-gray-400">Frequência Semanal</Label>
                  <Input
                    id="frequency"
                    value={userData.weeklyFrequency}
                    disabled={!isEditing}
                    className="bg-[#0D0D0D] border-gray-800 text-white disabled:opacity-70"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dietary" className="text-gray-400">Preferências Alimentares</Label>
                  <Input
                    id="dietary"
                    value={userData.dietaryPreferences}
                    disabled={!isEditing}
                    className="bg-[#0D0D0D] border-gray-800 text-white disabled:opacity-70"
                  />
                </div>
              </div>
            </Card>

            {/* Achievements */}
            <Card className="bg-[#1A1A1A] border-gray-800 p-6">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-[#800080]" />
                Conquistas
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className={`aspect-square rounded-lg flex flex-col items-center justify-center p-4 ${
                      achievement.unlocked
                        ? 'bg-gradient-to-br from-[#800080] to-[#A020F0]'
                        : 'bg-gray-800 opacity-50'
                    }`}
                  >
                    <span className="text-4xl mb-2">{achievement.icon}</span>
                    <p className="text-xs text-center">{achievement.title}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Avatar */}
            <Card className="bg-[#1A1A1A] border-gray-800 p-6">
              <div className="flex flex-col items-center">
                <div className="w-32 h-32 bg-gradient-to-br from-[#800080] to-[#A020F0] rounded-full flex items-center justify-center text-4xl font-bold mb-4">
                  {userData.name ? userData.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <h3 className="text-xl font-bold mb-1">{userData.name || 'Usuário'}</h3>
                <p className="text-sm text-gray-400 mb-4">{userData.email}</p>
                <div className="w-full space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Nível</span>
                    <span className="font-semibold text-[#800080]">Intermediário</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">XP</span>
                    <span className="font-semibold">1.250 / 2.000</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Stats Cards */}
            {stats.map((stat, index) => (
              <Card key={index} className="bg-[#1A1A1A] border-gray-800 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400 mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <div className="p-3 bg-[#800080]/20 rounded-lg">
                    <stat.icon className="w-6 h-6 text-[#800080]" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
