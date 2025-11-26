"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Dumbbell, Clock, TrendingUp, Play, Search, Filter, ChevronLeft } from "lucide-react"
import Link from "next/link"

const workouts = [
  {
    id: 1,
    title: "Treino de Peito e Tríceps",
    duration: "45 min",
    level: "Intermediário",
    exercises: 5,
    calories: 350,
    description: "Foco em hipertrofia e definição muscular"
  },
  {
    id: 2,
    title: "Treino de Costas e Bíceps",
    duration: "50 min",
    level: "Intermediário",
    exercises: 6,
    calories: 380,
    description: "Desenvolvimento de força e massa muscular"
  },
  {
    id: 3,
    title: "Treino de Pernas",
    duration: "60 min",
    level: "Avançado",
    exercises: 7,
    calories: 450,
    description: "Treino intenso para membros inferiores"
  },
  {
    id: 4,
    title: "Treino de Ombros e Abdômen",
    duration: "40 min",
    level: "Intermediário",
    exercises: 5,
    calories: 300,
    description: "Fortalecimento e definição"
  },
  {
    id: 5,
    title: "Treino HIIT Cardio",
    duration: "30 min",
    level: "Todos os níveis",
    exercises: 8,
    calories: 400,
    description: "Alta intensidade para queima de gordura"
  },
  {
    id: 6,
    title: "Treino Full Body",
    duration: "55 min",
    level: "Iniciante",
    exercises: 6,
    calories: 320,
    description: "Treino completo para todo o corpo"
  }
]

export default function Treinos() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredWorkouts = workouts.filter(workout =>
    workout.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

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
                <Dumbbell className="w-8 h-8 text-[#800080]" />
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
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            Planos de <span className="text-[#800080]">Treino</span>
          </h2>
          <p className="text-gray-400 text-lg">Escolha o treino perfeito para seus objetivos</p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Buscar treinos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-[#1A1A1A] border-gray-800 text-white focus:border-[#800080]"
            />
          </div>
          <Button variant="outline" className="border-gray-800 hover:bg-gray-800">
            <Filter className="w-4 h-4 mr-2" />
            Filtros
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="bg-[#1A1A1A] border-gray-800 p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#800080]/20 rounded-lg">
                <Dumbbell className="w-6 h-6 text-[#800080]" />
              </div>
              <div>
                <p className="text-2xl font-bold">24</p>
                <p className="text-sm text-gray-400">Treinos disponíveis</p>
              </div>
            </div>
          </Card>
          <Card className="bg-[#1A1A1A] border-gray-800 p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#800080]/20 rounded-lg">
                <Clock className="w-6 h-6 text-[#800080]" />
              </div>
              <div>
                <p className="text-2xl font-bold">12h</p>
                <p className="text-sm text-gray-400">Tempo total treinado</p>
              </div>
            </div>
          </Card>
          <Card className="bg-[#1A1A1A] border-gray-800 p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#800080]/20 rounded-lg">
                <TrendingUp className="w-6 h-6 text-[#800080]" />
              </div>
              <div>
                <p className="text-2xl font-bold">+15%</p>
                <p className="text-sm text-gray-400">Evolução mensal</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Workouts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWorkouts.map((workout) => (
            <Card key={workout.id} className="bg-[#1A1A1A] border-gray-800 overflow-hidden hover:border-[#800080] transition-all group">
              <div className="h-40 bg-gradient-to-br from-[#800080] to-[#A020F0] flex items-center justify-center">
                <Dumbbell className="w-16 h-16 text-white opacity-50" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs bg-[#800080]/20 text-[#800080] px-2 py-1 rounded">
                    {workout.level}
                  </span>
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {workout.duration}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">{workout.title}</h3>
                <p className="text-sm text-gray-400 mb-4">{workout.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                  <span>{workout.exercises} exercícios</span>
                  <span>{workout.calories} kcal</span>
                </div>
                <Button className="w-full bg-gradient-to-r from-[#800080] to-[#A020F0] hover:from-[#9000A0] hover:to-[#B030FF] group-hover:shadow-lg group-hover:shadow-[#800080]/50 transition-all">
                  <Play className="w-4 h-4 mr-2" />
                  Iniciar Treino
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredWorkouts.length === 0 && (
          <div className="text-center py-12">
            <Dumbbell className="w-16 h-16 text-gray-700 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">Nenhum treino encontrado</h3>
            <p className="text-gray-500">Tente buscar por outro termo</p>
          </div>
        )}
      </main>
    </div>
  )
}
