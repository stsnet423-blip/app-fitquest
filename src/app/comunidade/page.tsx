"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Users, ChevronLeft, Heart, MessageCircle, Share2, Trophy, TrendingUp, User } from "lucide-react"
import Link from "next/link"

const posts = [
  {
    id: 1,
    user: "Maria Silva",
    avatar: "MS",
    time: "2h atrás",
    content: "Completei meu desafio de 30 dias! 🎉 Perdi 4kg e ganhei muita disposição. Obrigada FitQuest pela motivação!",
    likes: 45,
    comments: 12,
    achievement: "Desafio 30 Dias"
  },
  {
    id: 2,
    user: "João Santos",
    avatar: "JS",
    time: "5h atrás",
    content: "Novo recorde pessoal no supino! 💪 100kg x 5 reps. A consistência está valendo a pena!",
    likes: 67,
    comments: 18,
    image: true
  },
  {
    id: 3,
    user: "Ana Costa",
    avatar: "AC",
    time: "1 dia atrás",
    content: "Alguém tem dicas de receitas fit para o jantar? Estou sem ideias essa semana 🤔",
    likes: 23,
    comments: 34
  },
  {
    id: 4,
    user: "Pedro Lima",
    avatar: "PL",
    time: "1 dia atrás",
    content: "Primeira semana de treino concluída! Músculos doloridos mas motivação lá em cima! 🔥",
    likes: 89,
    comments: 21,
    achievement: "Primeira Semana"
  },
  {
    id: 5,
    user: "Carla Mendes",
    avatar: "CM",
    time: "2 dias atrás",
    content: "Batendo a meta de 10k passos todos os dias! Quem mais está no desafio? 👟",
    likes: 56,
    comments: 15
  }
]

const challenges = [
  {
    id: 1,
    title: "Desafio 30 Dias",
    participants: 234,
    daysLeft: 12,
    description: "Complete 30 dias consecutivos de treino"
  },
  {
    id: 2,
    title: "10K Passos Diários",
    participants: 189,
    daysLeft: 20,
    description: "Caminhe 10.000 passos por dia durante 30 dias"
  },
  {
    id: 3,
    title: "Hidratação Master",
    participants: 156,
    daysLeft: 8,
    description: "Beba 3L de água por dia durante 21 dias"
  }
]

const leaderboard = [
  { rank: 1, name: "Carlos Oliveira", points: 2450, badge: "🏆" },
  { rank: 2, name: "Juliana Rocha", points: 2380, badge: "🥈" },
  { rank: 3, name: "Roberto Alves", points: 2210, badge: "🥉" },
  { rank: 4, name: "Fernanda Lima", points: 2100, badge: "" },
  { rank: 5, name: "Você", points: 1950, badge: "", highlight: true }
]

export default function Comunidade() {
  const [newPost, setNewPost] = useState("")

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
                <Users className="w-8 h-8 text-[#800080]" />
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
            <span className="text-[#800080]">Comunidade</span> FitQuest
          </h2>
          <p className="text-gray-400 text-lg">Conecte-se, compartilhe e inspire-se</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-6">
            {/* Create Post */}
            <Card className="bg-[#1A1A1A] border-gray-800 p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#800080] rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <Textarea
                    placeholder="Compartilhe sua conquista ou dica..."
                    value={newPost}
                    onChange={(e) => setNewPost(e.target.value)}
                    className="bg-[#0D0D0D] border-gray-800 text-white mb-3 resize-none focus:border-[#800080]"
                    rows={3}
                  />
                  <Button className="bg-gradient-to-r from-[#800080] to-[#A020F0] hover:from-[#9000A0] hover:to-[#B030FF]">
                    Publicar
                  </Button>
                </div>
              </div>
            </Card>

            {/* Posts Feed */}
            {posts.map((post) => (
              <Card key={post.id} className="bg-[#1A1A1A] border-gray-800 p-6 hover:border-gray-700 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#800080] rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                    {post.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h4 className="font-bold">{post.user}</h4>
                        <p className="text-xs text-gray-400">{post.time}</p>
                      </div>
                      {post.achievement && (
                        <span className="text-xs bg-[#800080]/20 text-[#800080] px-3 py-1 rounded-full flex items-center gap-1">
                          <Trophy className="w-3 h-3" />
                          {post.achievement}
                        </span>
                      )}
                    </div>
                    <p className="text-sm mb-4">{post.content}</p>
                    {post.image && (
                      <div className="h-48 bg-gradient-to-br from-[#800080] to-[#A020F0] rounded-lg mb-4 flex items-center justify-center">
                        <span className="text-6xl">💪</span>
                      </div>
                    )}
                    <div className="flex items-center gap-6 text-sm text-gray-400">
                      <button className="flex items-center gap-2 hover:text-[#800080] transition-colors">
                        <Heart className="w-4 h-4" />
                        <span>{post.likes}</span>
                      </button>
                      <button className="flex items-center gap-2 hover:text-[#800080] transition-colors">
                        <MessageCircle className="w-4 h-4" />
                        <span>{post.comments}</span>
                      </button>
                      <button className="flex items-center gap-2 hover:text-[#800080] transition-colors">
                        <Share2 className="w-4 h-4" />
                        <span>Compartilhar</span>
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Active Challenges */}
            <Card className="bg-[#1A1A1A] border-gray-800 p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-[#800080]" />
                Desafios Ativos
              </h3>
              <div className="space-y-4">
                {challenges.map((challenge) => (
                  <div key={challenge.id} className="bg-[#0D0D0D] rounded-lg p-4 border border-gray-800">
                    <h4 className="font-semibold mb-1">{challenge.title}</h4>
                    <p className="text-xs text-gray-400 mb-3">{challenge.description}</p>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-400">{challenge.participants} participantes</span>
                      <span className="text-[#800080]">{challenge.daysLeft} dias restantes</span>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full mt-3 border-gray-800 hover:bg-gray-800 hover:border-[#800080] text-xs"
                    >
                      Participar
                    </Button>
                  </div>
                ))}
              </div>
            </Card>

            {/* Leaderboard */}
            <Card className="bg-[#1A1A1A] border-gray-800 p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#800080]" />
                Ranking Mensal
              </h3>
              <div className="space-y-3">
                {leaderboard.map((entry) => (
                  <div 
                    key={entry.rank}
                    className={`flex items-center justify-between p-3 rounded-lg ${
                      entry.highlight 
                        ? 'bg-[#800080]/20 border border-[#800080]' 
                        : 'bg-[#0D0D0D] border border-gray-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-bold w-6">{entry.badge || `#${entry.rank}`}</span>
                      <span className="text-sm">{entry.name}</span>
                    </div>
                    <span className="text-sm font-semibold text-[#800080]">{entry.points} pts</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Community Stats */}
            <Card className="bg-gradient-to-br from-[#800080] to-[#A020F0] border-0 p-6">
              <h3 className="text-xl font-bold mb-4">📊 Estatísticas</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="opacity-90">Membros ativos</span>
                  <span className="font-bold">2.847</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-90">Treinos realizados</span>
                  <span className="font-bold">15.234</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-90">Conquistas desbloqueadas</span>
                  <span className="font-bold">8.921</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
