"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Apple, ChevronLeft, Flame, Droplet, Beef, Cookie } from "lucide-react"
import Link from "next/link"

const meals = [
  {
    id: 1,
    type: "Café da Manhã",
    time: "07:00 - 08:00",
    items: [
      { name: "Omelete de 3 ovos", calories: 210 },
      { name: "Aveia com banana", calories: 180 },
      { name: "Suco de laranja natural", calories: 60 }
    ],
    total: 450
  },
  {
    id: 2,
    type: "Lanche da Manhã",
    time: "10:00 - 10:30",
    items: [
      { name: "Iogurte grego", calories: 120 },
      { name: "Mix de castanhas", calories: 100 }
    ],
    total: 220
  },
  {
    id: 3,
    type: "Almoço",
    time: "12:00 - 13:00",
    items: [
      { name: "Peito de frango grelhado (200g)", calories: 330 },
      { name: "Arroz integral (150g)", calories: 180 },
      { name: "Salada verde", calories: 40 },
      { name: "Feijão (100g)", calories: 100 }
    ],
    total: 650
  },
  {
    id: 4,
    type: "Lanche da Tarde",
    time: "16:00 - 16:30",
    items: [
      { name: "Batata doce (150g)", calories: 130 },
      { name: "Pasta de amendoim (20g)", calories: 120 }
    ],
    total: 250
  },
  {
    id: 5,
    type: "Jantar",
    time: "19:00 - 20:00",
    items: [
      { name: "Salmão grelhado (180g)", calories: 280 },
      { name: "Legumes no vapor", calories: 80 },
      { name: "Quinoa (100g)", calories: 140 }
    ],
    total: 500
  },
  {
    id: 6,
    type: "Ceia",
    time: "22:00",
    items: [
      { name: "Queijo cottage (100g)", calories: 98 },
      { name: "Chá verde", calories: 2 }
    ],
    total: 100
  }
]

const macros = {
  protein: { current: 180, target: 200, unit: "g" },
  carbs: { current: 220, target: 250, unit: "g" },
  fats: { current: 55, target: 70, unit: "g" },
  water: { current: 2.5, target: 3.0, unit: "L" }
}

export default function Dieta() {
  const totalCalories = meals.reduce((sum, meal) => sum + meal.total, 0)
  const targetCalories = 2200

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
                <Apple className="w-8 h-8 text-[#800080]" />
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
            Plano <span className="text-[#800080]">Alimentar</span>
          </h2>
          <p className="text-gray-400 text-lg">Seu cardápio personalizado para hoje</p>
        </div>

        {/* Calories Overview */}
        <Card className="bg-[#1A1A1A] border-gray-800 p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-2xl font-bold">{totalCalories} / {targetCalories} kcal</h3>
              <p className="text-sm text-gray-400">Calorias consumidas hoje</p>
            </div>
            <div className="p-4 bg-[#800080]/20 rounded-full">
              <Flame className="w-8 h-8 text-[#800080]" />
            </div>
          </div>
          <Progress value={(totalCalories / targetCalories) * 100} className="h-3 bg-gray-800" />
          <p className="text-xs text-gray-400 mt-2">
            Restam {targetCalories - totalCalories} kcal para atingir sua meta diária
          </p>
        </Card>

        {/* Macros Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-[#1A1A1A] border-gray-800 p-4">
            <div className="flex items-center gap-2 mb-3">
              <Beef className="w-5 h-5 text-[#800080]" />
              <span className="text-sm text-gray-400">Proteínas</span>
            </div>
            <p className="text-2xl font-bold mb-1">
              {macros.protein.current}{macros.protein.unit}
            </p>
            <Progress 
              value={(macros.protein.current / macros.protein.target) * 100} 
              className="h-2 bg-gray-800" 
            />
            <p className="text-xs text-gray-500 mt-1">
              Meta: {macros.protein.target}{macros.protein.unit}
            </p>
          </Card>

          <Card className="bg-[#1A1A1A] border-gray-800 p-4">
            <div className="flex items-center gap-2 mb-3">
              <Cookie className="w-5 h-5 text-[#800080]" />
              <span className="text-sm text-gray-400">Carboidratos</span>
            </div>
            <p className="text-2xl font-bold mb-1">
              {macros.carbs.current}{macros.carbs.unit}
            </p>
            <Progress 
              value={(macros.carbs.current / macros.carbs.target) * 100} 
              className="h-2 bg-gray-800" 
            />
            <p className="text-xs text-gray-500 mt-1">
              Meta: {macros.carbs.target}{macros.carbs.unit}
            </p>
          </Card>

          <Card className="bg-[#1A1A1A] border-gray-800 p-4">
            <div className="flex items-center gap-2 mb-3">
              <Flame className="w-5 h-5 text-[#800080]" />
              <span className="text-sm text-gray-400">Gorduras</span>
            </div>
            <p className="text-2xl font-bold mb-1">
              {macros.fats.current}{macros.fats.unit}
            </p>
            <Progress 
              value={(macros.fats.current / macros.fats.target) * 100} 
              className="h-2 bg-gray-800" 
            />
            <p className="text-xs text-gray-500 mt-1">
              Meta: {macros.fats.target}{macros.fats.unit}
            </p>
          </Card>

          <Card className="bg-[#1A1A1A] border-gray-800 p-4">
            <div className="flex items-center gap-2 mb-3">
              <Droplet className="w-5 h-5 text-[#800080]" />
              <span className="text-sm text-gray-400">Água</span>
            </div>
            <p className="text-2xl font-bold mb-1">
              {macros.water.current}{macros.water.unit}
            </p>
            <Progress 
              value={(macros.water.current / macros.water.target) * 100} 
              className="h-2 bg-gray-800" 
            />
            <p className="text-xs text-gray-500 mt-1">
              Meta: {macros.water.target}{macros.water.unit}
            </p>
          </Card>
        </div>

        {/* Meals Timeline */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold">Refeições do Dia</h3>
          {meals.map((meal, index) => (
            <Card key={meal.id} className="bg-[#1A1A1A] border-gray-800 p-6 hover:border-[#800080] transition-all">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="text-xl font-bold mb-1">{meal.type}</h4>
                  <p className="text-sm text-gray-400">{meal.time}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-[#800080]">{meal.total}</p>
                  <p className="text-xs text-gray-400">kcal</p>
                </div>
              </div>
              <div className="space-y-2">
                {meal.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex items-center justify-between py-2 border-b border-gray-800 last:border-0">
                    <span className="text-sm">{item.name}</span>
                    <span className="text-sm text-gray-400">{item.calories} kcal</span>
                  </div>
                ))}
              </div>
              <Button 
                variant="outline" 
                className="w-full mt-4 border-gray-800 hover:bg-gray-800 hover:border-[#800080]"
              >
                Marcar como consumido
              </Button>
            </Card>
          ))}
        </div>

        {/* Tips Section */}
        <Card className="bg-gradient-to-r from-[#800080] to-[#A020F0] border-0 p-6 mt-8">
          <h3 className="text-xl font-bold mb-2">💡 Dica do Dia</h3>
          <p className="text-sm opacity-90">
            Beba água antes das refeições para melhorar a digestão e aumentar a sensação de saciedade. 
            Isso pode ajudar no controle do apetite e na hidratação adequada.
          </p>
        </Card>
      </main>
    </div>
  )
}
