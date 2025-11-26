"use client"

import { Card } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { week: 'Sem 1', peso: 75, treinos: 3 },
  { week: 'Sem 2', peso: 74.5, treinos: 4 },
  { week: 'Sem 3', peso: 74, treinos: 4 },
  { week: 'Sem 4', peso: 73.5, treinos: 5 },
  { week: 'Sem 5', peso: 73, treinos: 4 },
  { week: 'Sem 6', peso: 72.5, treinos: 5 },
]

export function ProgressChart() {
  return (
    <Card className="bg-[#1A1A1A] border-gray-800 p-6">
      <h3 className="text-xl font-bold mb-6">Evolução de Peso</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis 
            dataKey="week" 
            stroke="#888"
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            stroke="#888"
            style={{ fontSize: '12px' }}
            domain={[70, 76]}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1A1A1A', 
              border: '1px solid #333',
              borderRadius: '8px',
              color: '#fff'
            }}
          />
          <Line 
            type="monotone" 
            dataKey="peso" 
            stroke="#800080" 
            strokeWidth={3}
            dot={{ fill: '#800080', r: 5 }}
            activeDot={{ r: 7 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  )
}

export function WorkoutFrequencyChart() {
  return (
    <Card className="bg-[#1A1A1A] border-gray-800 p-6">
      <h3 className="text-xl font-bold mb-6">Frequência de Treinos</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis 
            dataKey="week" 
            stroke="#888"
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            stroke="#888"
            style={{ fontSize: '12px' }}
            domain={[0, 7]}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1A1A1A', 
              border: '1px solid #333',
              borderRadius: '8px',
              color: '#fff'
            }}
          />
          <Line 
            type="monotone" 
            dataKey="treinos" 
            stroke="#A020F0" 
            strokeWidth={3}
            dot={{ fill: '#A020F0', r: 5 }}
            activeDot={{ r: 7 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  )
}
