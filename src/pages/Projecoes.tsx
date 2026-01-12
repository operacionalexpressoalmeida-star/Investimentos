import { useInvest } from '@/context/InvestContext'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { formatCurrency } from '@/lib/formatters'
import { useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart'

export default function Projecoes() {
  const { assets, settings } = useInvest()
  const currentWealth = assets.reduce((acc, a) => acc + a.price * a.quantity, 0)

  const [monthlyContribution, setMonthlyContribution] = useState([2000])
  const [reinvestDividends, setReinvestDividends] = useState(true)

  const months = 72 // 6 years

  const generateProjectionData = () => {
    let conservative = currentWealth
    let moderate = currentWealth
    let aggressive = currentWealth
    const data = []

    for (let i = 0; i <= months; i++) {
      data.push({
        month: i,
        Conservador: conservative,
        Moderado: moderate,
        Agressivo: aggressive,
      })

      // Monthly growth rates (mock) + Contribution
      // Conservative: 0.6% mo, Moderate: 0.9% mo, Aggressive: 1.2% mo
      const contribution = monthlyContribution[0]

      // Approx yield for reinvestment
      const divYield = reinvestDividends ? 0.007 : 0

      conservative = conservative * (1 + 0.006 + divYield) + contribution
      moderate = moderate * (1 + 0.009 + divYield) + contribution
      aggressive = aggressive * (1 + 0.012 + divYield) + contribution
    }
    return data
  }

  const data = generateProjectionData()
  const finalModerate = data[data.length - 1].Moderado

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            Simulador de Futuro
          </h2>
          <p className="text-muted-foreground">
            Projeção de patrimônio para os próximos 6 anos.
          </p>
        </div>
      </div>

      <Card className="bg-slate-50 border-slate-200">
        <CardHeader>
          <CardTitle>Parâmetros da Simulação</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <div className="flex justify-between">
              <Label>Aporte Mensal</Label>
              <span className="font-bold text-xp-navy">
                {formatCurrency(monthlyContribution[0])}
              </span>
            </div>
            <Slider
              value={monthlyContribution}
              onValueChange={setMonthlyContribution}
              max={20000}
              step={100}
              className="py-4"
            />
          </div>
          <div className="flex items-center justify-between space-x-2 border p-4 rounded-lg bg-white">
            <div className="space-y-0.5">
              <Label>Reinvestir Dividendos</Label>
              <p className="text-xs text-muted-foreground">
                Considerar "Juros Compostos" no cálculo
              </p>
            </div>
            <Switch
              checked={reinvestDividends}
              onCheckedChange={setReinvestDividends}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Evolução Projetada (72 Meses)</CardTitle>
          <CardDescription>
            Comparativo entre cenários de rentabilidade
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={{}} className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={data}
                margin={{ top: 5, right: 20, bottom: 5, left: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e5e7eb"
                />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `Mês ${v}`}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `R$ ${(value / 1000).toFixed(0)}k`}
                  width={80}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-white p-3 border rounded shadow-lg text-sm">
                          <p className="font-bold mb-2">
                            Mês {payload[0].payload.month}
                          </p>
                          {payload.map((entry: any) => (
                            <div
                              key={entry.name}
                              className="flex items-center gap-2 mb-1"
                              style={{ color: entry.color }}
                            >
                              <span
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: entry.color }}
                              ></span>
                              <span>
                                {entry.name}: {formatCurrency(entry.value)}
                              </span>
                            </div>
                          ))}
                        </div>
                      )
                    }
                    return null
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="Conservador"
                  stroke="#64748b"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="Moderado"
                  stroke="#000B1C"
                  strokeWidth={3}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="Agressivo"
                  stroke="#10B981"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        {['Conservador', 'Moderado', 'Agressivo'].map((scenario) => {
          const finalValue = data[data.length - 1][
            scenario as keyof (typeof data)[0]
          ] as number
          return (
            <Card
              key={scenario}
              className={
                scenario === 'Moderado' ? 'border-xp-gold border-2' : ''
              }
            >
              <CardHeader>
                <CardTitle className="text-base">{scenario}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {formatCurrency(finalValue)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">em 6 anos</p>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
