"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import { ChevronRight, ChevronLeft, Dumbbell, Target, Calendar, User, Apple, Activity, Home, Clock, Heart, Utensils, Trophy } from "lucide-react"

type QuizData = {
  goal: string
  currentlyTraining: string
  weeklyFrequency: string
  experienceLevel: string
  trainingTypes: string[]
  trainingLocation: string
  sessionDuration: string
  age: string
  height: string
  weight: string
  targetWeight: string
  name: string
  dietaryRestrictions: string
  dietaryRestrictionsDetails: string
  dietaryPreferences: string[]
  dietaryPreferencesOther: string
  healthConditions: string
  healthConditionsDetails: string
  supplements: string
  supplementsDetails: string
  hobbies: string
  motivation: string[]
  motivationOther: string
  mainDifficulty: string
  mainDifficultyOther: string
}

export default function FitQuestQuiz() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState<QuizData>({
    goal: "",
    currentlyTraining: "",
    weeklyFrequency: "",
    experienceLevel: "",
    trainingTypes: [],
    trainingLocation: "",
    sessionDuration: "",
    age: "",
    height: "",
    weight: "",
    targetWeight: "",
    name: "",
    dietaryRestrictions: "",
    dietaryRestrictionsDetails: "",
    dietaryPreferences: [],
    dietaryPreferencesOther: "",
    healthConditions: "",
    healthConditionsDetails: "",
    supplements: "",
    supplementsDetails: "",
    hobbies: "",
    motivation: [],
    motivationOther: "",
    mainDifficulty: "",
    mainDifficultyOther: ""
  })

  const totalSteps = 19

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      router.push('/login')
      return
    }

    // Verificar se já completou o quiz
    const { data: quizData } = await supabase
      .from('quiz_responses')
      .select('*')
      .eq('user_id', user.id)
      .single()

    if (quizData) {
      router.push('/dashboard')
    }
  }

  const updateField = (field: keyof QuizData, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const toggleArrayField = (field: keyof QuizData, value: string) => {
    const currentArray = formData[field] as string[]
    const newArray = currentArray.includes(value)
      ? currentArray.filter(item => item !== value)
      : [...currentArray, value]
    updateField(field, newArray)
  }

  const nextStep = () => {
    if (step < totalSteps - 1) setStep(step + 1)
  }

  const prevStep = () => {
    if (step > 0) setStep(step - 1)
  }

  const handleSubmit = async () => {
    setLoading(true)
    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        router.push('/login')
        return
      }

      // Atualizar nome no perfil
      await supabase
        .from('profiles')
        .update({ name: formData.name })
        .eq('id', user.id)

      // Salvar respostas do quiz
      const { error } = await supabase.from('quiz_responses').insert({
        user_id: user.id,
        goal: formData.goal,
        currently_training: formData.currentlyTraining,
        weekly_frequency: formData.weeklyFrequency,
        experience_level: formData.experienceLevel,
        training_types: formData.trainingTypes,
        training_location: formData.trainingLocation,
        session_duration: formData.sessionDuration,
        age: parseInt(formData.age),
        height: parseInt(formData.height),
        weight: parseFloat(formData.weight),
        target_weight: parseFloat(formData.targetWeight),
        dietary_restrictions: formData.dietaryRestrictions,
        dietary_restrictions_details: formData.dietaryRestrictionsDetails,
        dietary_preferences: formData.dietaryPreferences,
        dietary_preferences_other: formData.dietaryPreferencesOther,
        health_conditions: formData.healthConditions,
        health_conditions_details: formData.healthConditionsDetails,
        supplements: formData.supplements,
        supplements_details: formData.supplementsDetails,
        hobbies: formData.hobbies,
        motivation: formData.motivation,
        motivation_other: formData.motivationOther,
        main_difficulty: formData.mainDifficulty,
        main_difficulty_other: formData.mainDifficultyOther,
      })

      if (error) throw error

      router.push('/dashboard')
    } catch (error) {
      console.error('Erro ao salvar quiz:', error)
      alert('Erro ao salvar suas respostas. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  const isStepValid = () => {
    switch(step) {
      case 0: return formData.goal !== ""
      case 1: return formData.currentlyTraining !== ""
      case 2: return formData.weeklyFrequency !== ""
      case 3: return formData.experienceLevel !== ""
      case 4: return formData.trainingTypes.length > 0
      case 5: return formData.trainingLocation !== ""
      case 6: return formData.sessionDuration !== ""
      case 7: return formData.age !== ""
      case 8: return formData.height !== ""
      case 9: return formData.weight !== ""
      case 10: return formData.targetWeight !== ""
      case 11: return formData.name !== ""
      case 12: return formData.dietaryRestrictions !== ""
      case 13: return formData.dietaryPreferences.length > 0
      case 14: return formData.healthConditions !== ""
      case 15: return formData.supplements !== ""
      case 16: return formData.hobbies !== ""
      case 17: return formData.motivation.length > 0
      case 18: return formData.mainDifficulty !== ""
      default: return false
    }
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Dumbbell className="w-10 h-10 text-[#800080]" />
            <h1 className="text-4xl md:text-5xl font-bold font-inter">
              Fit<span className="text-[#800080]">Quest</span>
            </h1>
          </div>
          <p className="text-gray-400 text-lg">Sua jornada fitness começa aqui</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Etapa {step + 1} de {totalSteps}</span>
            <span>{Math.round(((step + 1) / totalSteps) * 100)}%</span>
          </div>
          <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[#800080] to-[#A020F0] transition-all duration-500 ease-out"
              style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Quiz Card */}
        <div className="bg-[#1A1A1A] rounded-2xl p-8 md:p-12 shadow-2xl border border-gray-800">
          <div className="min-h-[300px]">
            {/* Step 0: Goal */}
            {step === 0 && (
              <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <Target className="w-6 h-6 text-[#800080]" />
                  <h2 className="text-2xl font-bold">Qual é a sua principal meta?</h2>
                </div>
                <RadioGroup value={formData.goal} onValueChange={(value) => updateField("goal", value)}>
                  <div className="space-y-3">
                    {[
                      { value: "emagrecer", label: "🔥 Emagrecer" },
                      { value: "ganhar-massa", label: "💪 Ganhar massa muscular" },
                      { value: "manter", label: "⚖️ Manter o peso" },
                      { value: "resistencia", label: "🏃 Aumentar a resistência física" },
                      { value: "saude-geral", label: "❤️ Melhorar a saúde geral" }
                    ].map(option => (
                      <label key={option.value} className="flex items-center space-x-3 p-4 rounded-lg border-2 border-gray-700 hover:border-[#800080] cursor-pointer transition-all">
                        <RadioGroupItem value={option.value} id={option.value} />
                        <Label htmlFor={option.value} className="cursor-pointer flex-1 text-lg">
                          {option.label}
                        </Label>
                      </label>
                    ))}
                  </div>
                </RadioGroup>
              </div>
            )}

            {/* Step 1: Currently Training */}
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <Dumbbell className="w-6 h-6 text-[#800080]" />
                  <h2 className="text-2xl font-bold">Você já treina atualmente?</h2>
                </div>
                <RadioGroup value={formData.currentlyTraining} onValueChange={(value) => updateField("currentlyTraining", value)}>
                  <div className="space-y-3">
                    <label className="flex items-center space-x-3 p-4 rounded-lg border-2 border-gray-700 hover:border-[#800080] cursor-pointer transition-all">
                      <RadioGroupItem value="sim" id="sim" />
                      <Label htmlFor="sim" className="cursor-pointer flex-1 text-lg">
                        ✅ Sim
                      </Label>
                    </label>
                    <label className="flex items-center space-x-3 p-4 rounded-lg border-2 border-gray-700 hover:border-[#800080] cursor-pointer transition-all">
                      <RadioGroupItem value="nao" id="nao" />
                      <Label htmlFor="nao" className="cursor-pointer flex-1 text-lg">
                        ❌ Não
                      </Label>
                    </label>
                  </div>
                </RadioGroup>
              </div>
            )}

            {/* Step 2: Weekly Frequency */}
            {step === 2 && (
              <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="w-6 h-6 text-[#800080]" />
                  <h2 className="text-2xl font-bold">Quantas vezes na semana você deseja treinar?</h2>
                </div>
                <RadioGroup value={formData.weeklyFrequency} onValueChange={(value) => updateField("weeklyFrequency", value)}>
                  <div className="space-y-3">
                    {[
                      { value: "1-2", label: "1-2 vezes" },
                      { value: "3-4", label: "3-4 vezes" },
                      { value: "5-6", label: "5-6 vezes" },
                      { value: "todos-dias", label: "Todos os dias" }
                    ].map(option => (
                      <label key={option.value} className="flex items-center space-x-3 p-4 rounded-lg border-2 border-gray-700 hover:border-[#800080] cursor-pointer transition-all">
                        <RadioGroupItem value={option.value} id={option.value} />
                        <Label htmlFor={option.value} className="cursor-pointer flex-1 text-lg">
                          📅 {option.label}
                        </Label>
                      </label>
                    ))}
                  </div>
                </RadioGroup>
              </div>
            )}

            {/* Step 3: Experience Level */}
            {step === 3 && (
              <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <Activity className="w-6 h-6 text-[#800080]" />
                  <h2 className="text-2xl font-bold">Qual o seu nível de experiência com treinos?</h2>
                </div>
                <RadioGroup value={formData.experienceLevel} onValueChange={(value) => updateField("experienceLevel", value)}>
                  <div className="space-y-3">
                    {[
                      { value: "iniciante", label: "🌱 Iniciante" },
                      { value: "intermediario", label: "💪 Intermediário" },
                      { value: "avancado", label: "🏆 Avançado" }
                    ].map(option => (
                      <label key={option.value} className="flex items-center space-x-3 p-4 rounded-lg border-2 border-gray-700 hover:border-[#800080] cursor-pointer transition-all">
                        <RadioGroupItem value={option.value} id={option.value} />
                        <Label htmlFor={option.value} className="cursor-pointer flex-1 text-lg">
                          {option.label}
                        </Label>
                      </label>
                    ))}
                  </div>
                </RadioGroup>
              </div>
            )}

            {/* Step 4: Training Types */}
            {step === 4 && (
              <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <Dumbbell className="w-6 h-6 text-[#800080]" />
                  <h2 className="text-2xl font-bold">Quais tipos de treino você prefere?</h2>
                  <span className="text-sm text-gray-400">(Escolha quantos quiser)</span>
                </div>
                <div className="space-y-3">
                  {[
                    { value: "musculacao", label: "💪 Musculação" },
                    { value: "cardio", label: "🏃 Cardio (corrida, bicicleta, etc.)" },
                    { value: "hiit", label: "🔥 HIIT (treino intervalado de alta intensidade)" },
                    { value: "pilates-yoga", label: "🧘 Pilates/Yoga" },
                    { value: "danca", label: "💃 Dança" }
                  ].map(option => (
                    <div key={option.value} className="flex items-center space-x-3 p-4 rounded-lg border-2 border-gray-700 hover:border-[#800080] cursor-pointer transition-all">
                      <Checkbox 
                        id={option.value}
                        checked={formData.trainingTypes.includes(option.value)}
                        onCheckedChange={() => toggleArrayField("trainingTypes", option.value)}
                      />
                      <Label htmlFor={option.value} className="cursor-pointer flex-1 text-lg">
                        {option.label}
                      </Label>
                    </div>
                  ))}
                  <div className="space-y-2">
                    <Label className="text-gray-400">Outro (especifique)</Label>
                    <Input
                      placeholder="Digite aqui..."
                      className="bg-[#0D0D0D] border-gray-700 text-white"
                      onChange={(e) => {
                        if (e.target.value && !formData.trainingTypes.includes("outro")) {
                          toggleArrayField("trainingTypes", "outro")
                        }
                      }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 5: Training Location */}
            {step === 5 && (
              <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <Home className="w-6 h-6 text-[#800080]" />
                  <h2 className="text-2xl font-bold">Você prefere treinar em casa ou na academia?</h2>
                </div>
                <RadioGroup value={formData.trainingLocation} onValueChange={(value) => updateField("trainingLocation", value)}>
                  <div className="space-y-3">
                    {[
                      { value: "casa", label: "🏠 Em casa" },
                      { value: "academia", label: "🏋️ Na academia" },
                      { value: "ambos", label: "🔄 Ambos" }
                    ].map(option => (
                      <label key={option.value} className="flex items-center space-x-3 p-4 rounded-lg border-2 border-gray-700 hover:border-[#800080] cursor-pointer transition-all">
                        <RadioGroupItem value={option.value} id={option.value} />
                        <Label htmlFor={option.value} className="cursor-pointer flex-1 text-lg">
                          {option.label}
                        </Label>
                      </label>
                    ))}
                  </div>
                </RadioGroup>
              </div>
            )}

            {/* Step 6: Session Duration */}
            {step === 6 && (
              <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-6 h-6 text-[#800080]" />
                  <h2 className="text-2xl font-bold">Quanto tempo você pode dedicar a cada sessão de treino?</h2>
                </div>
                <RadioGroup value={formData.sessionDuration} onValueChange={(value) => updateField("sessionDuration", value)}>
                  <div className="space-y-3">
                    {[
                      { value: "menos-30", label: "⏱️ Menos de 30 minutos" },
                      { value: "30-60", label: "⏰ 30-60 minutos" },
                      { value: "mais-60", label: "⏳ Mais de 60 minutos" }
                    ].map(option => (
                      <label key={option.value} className="flex items-center space-x-3 p-4 rounded-lg border-2 border-gray-700 hover:border-[#800080] cursor-pointer transition-all">
                        <RadioGroupItem value={option.value} id={option.value} />
                        <Label htmlFor={option.value} className="cursor-pointer flex-1 text-lg">
                          {option.label}
                        </Label>
                      </label>
                    ))}
                  </div>
                </RadioGroup>
              </div>
            )}

            {/* Step 7: Age */}
            {step === 7 && (
              <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <User className="w-6 h-6 text-[#800080]" />
                  <h2 className="text-2xl font-bold">Qual é a sua idade?</h2>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="age" className="text-gray-400">Idade (anos)</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="Ex: 25"
                    value={formData.age}
                    onChange={(e) => updateField("age", e.target.value)}
                    className="bg-[#0D0D0D] border-gray-700 text-white text-lg p-6 focus:border-[#800080] focus:ring-[#800080]"
                  />
                </div>
              </div>
            )}

            {/* Step 8: Height */}
            {step === 8 && (
              <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <User className="w-6 h-6 text-[#800080]" />
                  <h2 className="text-2xl font-bold">Qual é a sua altura?</h2>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="height" className="text-gray-400">Altura (cm)</Label>
                  <Input
                    id="height"
                    type="number"
                    placeholder="Ex: 175"
                    value={formData.height}
                    onChange={(e) => updateField("height", e.target.value)}
                    className="bg-[#0D0D0D] border-gray-700 text-white text-lg p-6 focus:border-[#800080] focus:ring-[#800080]"
                  />
                </div>
              </div>
            )}

            {/* Step 9: Weight */}
            {step === 9 && (
              <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <User className="w-6 h-6 text-[#800080]" />
                  <h2 className="text-2xl font-bold">Qual é o seu peso atual?</h2>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight" className="text-gray-400">Peso (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    placeholder="Ex: 70"
                    value={formData.weight}
                    onChange={(e) => updateField("weight", e.target.value)}
                    className="bg-[#0D0D0D] border-gray-700 text-white text-lg p-6 focus:border-[#800080] focus:ring-[#800080]"
                  />
                </div>
              </div>
            )}

            {/* Step 10: Target Weight */}
            {step === 10 && (
              <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <Target className="w-6 h-6 text-[#800080]" />
                  <h2 className="text-2xl font-bold">Qual é o peso desejado que você quer atingir?</h2>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="targetWeight" className="text-gray-400">Peso desejado (kg)</Label>
                  <Input
                    id="targetWeight"
                    type="number"
                    placeholder="Ex: 65"
                    value={formData.targetWeight}
                    onChange={(e) => updateField("targetWeight", e.target.value)}
                    className="bg-[#0D0D0D] border-gray-700 text-white text-lg p-6 focus:border-[#800080] focus:ring-[#800080]"
                  />
                </div>
              </div>
            )}

            {/* Step 11: Name */}
            {step === 11 && (
              <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <User className="w-6 h-6 text-[#800080]" />
                  <h2 className="text-2xl font-bold">Qual é o seu nome completo?</h2>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-gray-400">Nome completo</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Ex: João Silva"
                    value={formData.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    className="bg-[#0D0D0D] border-gray-700 text-white text-lg p-6 focus:border-[#800080] focus:ring-[#800080]"
                  />
                </div>
              </div>
            )}

            {/* Step 12: Dietary Restrictions */}
            {step === 12 && (
              <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <Apple className="w-6 h-6 text-[#800080]" />
                  <h2 className="text-2xl font-bold">Você tem alguma restrição alimentar ou alergia?</h2>
                </div>
                <RadioGroup value={formData.dietaryRestrictions} onValueChange={(value) => updateField("dietaryRestrictions", value)}>
                  <div className="space-y-3">
                    <label className="flex items-center space-x-3 p-4 rounded-lg border-2 border-gray-700 hover:border-[#800080] cursor-pointer transition-all">
                      <RadioGroupItem value="sim" id="restricoes-sim" />
                      <Label htmlFor="restricoes-sim" className="cursor-pointer flex-1 text-lg">
                        ✅ Sim
                      </Label>
                    </label>
                    <label className="flex items-center space-x-3 p-4 rounded-lg border-2 border-gray-700 hover:border-[#800080] cursor-pointer transition-all">
                      <RadioGroupItem value="nao" id="restricoes-nao" />
                      <Label htmlFor="restricoes-nao" className="cursor-pointer flex-1 text-lg">
                        ❌ Não
                      </Label>
                    </label>
                  </div>
                </RadioGroup>
                {formData.dietaryRestrictions === "sim" && (
                  <div className="space-y-2 mt-4">
                    <Label className="text-gray-400">Especifique suas restrições</Label>
                    <Textarea
                      placeholder="Ex: Alergia a amendoim, intolerância à lactose..."
                      value={formData.dietaryRestrictionsDetails}
                      onChange={(e) => updateField("dietaryRestrictionsDetails", e.target.value)}
                      className="bg-[#0D0D0D] border-gray-700 text-white min-h-[100px]"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Step 13: Dietary Preferences */}
            {step === 13 && (
              <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <Utensils className="w-6 h-6 text-[#800080]" />
                  <h2 className="text-2xl font-bold">Quais são suas preferências alimentares?</h2>
                  <span className="text-sm text-gray-400">(Escolha quantos quiser)</span>
                </div>
                <div className="space-y-3">
                  {[
                    { value: "vegetariano", label: "🥗 Vegetariano" },
                    { value: "vegano", label: "🌱 Vegano" },
                    { value: "low-carb", label: "🥩 Low Carb" },
                    { value: "paleo", label: "🍖 Paleo" },
                    { value: "sem-gluten", label: "🌾 Sem glúten" }
                  ].map(option => (
                    <div key={option.value} className="flex items-center space-x-3 p-4 rounded-lg border-2 border-gray-700 hover:border-[#800080] cursor-pointer transition-all">
                      <Checkbox 
                        id={option.value}
                        checked={formData.dietaryPreferences.includes(option.value)}
                        onCheckedChange={() => toggleArrayField("dietaryPreferences", option.value)}
                      />
                      <Label htmlFor={option.value} className="cursor-pointer flex-1 text-lg">
                        {option.label}
                      </Label>
                    </div>
                  ))}
                  <div className="space-y-2">
                    <Label className="text-gray-400">Outro (especifique)</Label>
                    <Input
                      placeholder="Digite aqui..."
                      value={formData.dietaryPreferencesOther}
                      onChange={(e) => {
                        updateField("dietaryPreferencesOther", e.target.value)
                        if (e.target.value && !formData.dietaryPreferences.includes("outro")) {
                          toggleArrayField("dietaryPreferences", "outro")
                        }
                      }}
                      className="bg-[#0D0D0D] border-gray-700 text-white"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 14: Health Conditions */}
            {step === 14 && (
              <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <Heart className="w-6 h-6 text-[#800080]" />
                  <h2 className="text-2xl font-bold">Você tem alguma condição de saúde que devemos considerar?</h2>
                </div>
                <RadioGroup value={formData.healthConditions} onValueChange={(value) => updateField("healthConditions", value)}>
                  <div className="space-y-3">
                    <label className="flex items-center space-x-3 p-4 rounded-lg border-2 border-gray-700 hover:border-[#800080] cursor-pointer transition-all">
                      <RadioGroupItem value="sim" id="saude-sim" />
                      <Label htmlFor="saude-sim" className="cursor-pointer flex-1 text-lg">
                        ✅ Sim
                      </Label>
                    </label>
                    <label className="flex items-center space-x-3 p-4 rounded-lg border-2 border-gray-700 hover:border-[#800080] cursor-pointer transition-all">
                      <RadioGroupItem value="nao" id="saude-nao" />
                      <Label htmlFor="saude-nao" className="cursor-pointer flex-1 text-lg">
                        ❌ Não
                      </Label>
                    </label>
                  </div>
                </RadioGroup>
                {formData.healthConditions === "sim" && (
                  <div className="space-y-2 mt-4">
                    <Label className="text-gray-400">Especifique suas condições</Label>
                    <Textarea
                      placeholder="Ex: Hipertensão, diabetes, problemas articulares..."
                      value={formData.healthConditionsDetails}
                      onChange={(e) => updateField("healthConditionsDetails", e.target.value)}
                      className="bg-[#0D0D0D] border-gray-700 text-white min-h-[100px]"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Step 15: Supplements */}
            {step === 15 && (
              <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <Activity className="w-6 h-6 text-[#800080]" />
                  <h2 className="text-2xl font-bold">Você costuma consumir suplementos alimentares?</h2>
                </div>
                <RadioGroup value={formData.supplements} onValueChange={(value) => updateField("supplements", value)}>
                  <div className="space-y-3">
                    <label className="flex items-center space-x-3 p-4 rounded-lg border-2 border-gray-700 hover:border-[#800080] cursor-pointer transition-all">
                      <RadioGroupItem value="sim" id="suplementos-sim" />
                      <Label htmlFor="suplementos-sim" className="cursor-pointer flex-1 text-lg">
                        ✅ Sim
                      </Label>
                    </label>
                    <label className="flex items-center space-x-3 p-4 rounded-lg border-2 border-gray-700 hover:border-[#800080] cursor-pointer transition-all">
                      <RadioGroupItem value="nao" id="suplementos-nao" />
                      <Label htmlFor="suplementos-nao" className="cursor-pointer flex-1 text-lg">
                        ❌ Não
                      </Label>
                    </label>
                  </div>
                </RadioGroup>
                {formData.supplements === "sim" && (
                  <div className="space-y-2 mt-4">
                    <Label className="text-gray-400">Especifique quais suplementos</Label>
                    <Textarea
                      placeholder="Ex: Whey protein, creatina, BCAA..."
                      value={formData.supplementsDetails}
                      onChange={(e) => updateField("supplementsDetails", e.target.value)}
                      className="bg-[#0D0D0D] border-gray-700 text-white min-h-[100px]"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Step 16: Hobbies */}
            {step === 16 && (
              <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <Trophy className="w-6 h-6 text-[#800080]" />
                  <h2 className="text-2xl font-bold">Quais são os seus hobbies ou atividades preferidas fora do treino?</h2>
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-400">Ex: leitura, esportes, música, etc.</Label>
                  <Textarea
                    placeholder="Digite seus hobbies..."
                    value={formData.hobbies}
                    onChange={(e) => updateField("hobbies", e.target.value)}
                    className="bg-[#0D0D0D] border-gray-700 text-white min-h-[120px]"
                  />
                </div>
              </div>
            )}

            {/* Step 17: Motivation */}
            {step === 17 && (
              <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <Target className="w-6 h-6 text-[#800080]" />
                  <h2 className="text-2xl font-bold">Como você se motiva a alcançar suas metas?</h2>
                  <span className="text-sm text-gray-400">(Escolha quantos quiser)</span>
                </div>
                <div className="space-y-3">
                  {[
                    { value: "amigos", label: "👥 Acompanhamento de amigos" },
                    { value: "desafios", label: "🎯 Desafios" },
                    { value: "recompensas", label: "🏆 Recompensas" }
                  ].map(option => (
                    <div key={option.value} className="flex items-center space-x-3 p-4 rounded-lg border-2 border-gray-700 hover:border-[#800080] cursor-pointer transition-all">
                      <Checkbox 
                        id={option.value}
                        checked={formData.motivation.includes(option.value)}
                        onCheckedChange={() => toggleArrayField("motivation", option.value)}
                      />
                      <Label htmlFor={option.value} className="cursor-pointer flex-1 text-lg">
                        {option.label}
                      </Label>
                    </div>
                  ))}
                  <div className="space-y-2">
                    <Label className="text-gray-400">Outros (especifique)</Label>
                    <Input
                      placeholder="Digite aqui..."
                      value={formData.motivationOther}
                      onChange={(e) => {
                        updateField("motivationOther", e.target.value)
                        if (e.target.value && !formData.motivation.includes("outros")) {
                          toggleArrayField("motivation", "outros")
                        }
                      }}
                      className="bg-[#0D0D0D] border-gray-700 text-white"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 18: Main Difficulty */}
            {step === 18 && (
              <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <Activity className="w-6 h-6 text-[#800080]" />
                  <h2 className="text-2xl font-bold">Qual é a sua maior dificuldade quando se trata de dieta e treino?</h2>
                </div>
                <RadioGroup value={formData.mainDifficulty} onValueChange={(value) => updateField("mainDifficulty", value)}>
                  <div className="space-y-3">
                    {[
                      { value: "motivacao", label: "💪 Manter a motivação" },
                      { value: "planejamento", label: "📋 Planejamento de refeições" },
                      { value: "lesoes", label: "🤕 Enfrentar lesões" },
                      { value: "tempo", label: "⏰ Falta de tempo" }
                    ].map(option => (
                      <label key={option.value} className="flex items-center space-x-3 p-4 rounded-lg border-2 border-gray-700 hover:border-[#800080] cursor-pointer transition-all">
                        <RadioGroupItem value={option.value} id={option.value} />
                        <Label htmlFor={option.value} className="cursor-pointer flex-1 text-lg">
                          {option.label}
                        </Label>
                      </label>
                    ))}
                    <label className="flex items-center space-x-3 p-4 rounded-lg border-2 border-gray-700 hover:border-[#800080] cursor-pointer transition-all">
                      <RadioGroupItem value="outro" id="dificuldade-outro" />
                      <Label htmlFor="dificuldade-outro" className="cursor-pointer flex-1 text-lg">
                        ✏️ Outro
                      </Label>
                    </label>
                  </div>
                </RadioGroup>
                {formData.mainDifficulty === "outro" && (
                  <div className="space-y-2 mt-4">
                    <Label className="text-gray-400">Especifique sua dificuldade</Label>
                    <Input
                      placeholder="Digite aqui..."
                      value={formData.mainDifficultyOther}
                      onChange={(e) => updateField("mainDifficultyOther", e.target.value)}
                      className="bg-[#0D0D0D] border-gray-700 text-white"
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-800">
            <Button
              onClick={prevStep}
              disabled={step === 0}
              variant="outline"
              className="border-gray-700 text-white hover:bg-gray-800 disabled:opacity-30"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>

            {step < totalSteps - 1 ? (
              <Button
                onClick={nextStep}
                disabled={!isStepValid()}
                className="bg-gradient-to-r from-[#800080] to-[#A020F0] hover:from-[#9000A0] hover:to-[#B030FF] disabled:opacity-50"
              >
                Próximo
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={!isStepValid() || loading}
                className="bg-gradient-to-r from-[#800080] to-[#A020F0] hover:from-[#9000A0] hover:to-[#B030FF] disabled:opacity-50"
              >
                {loading ? "Salvando..." : "Finalizar"}
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-500 text-sm mt-6">
          Seus dados estão seguros e serão usados apenas para personalizar sua experiência
        </p>
      </div>
    </div>
  )
}
