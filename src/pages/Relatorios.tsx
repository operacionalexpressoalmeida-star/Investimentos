import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'
import { useInvest } from '@/context/InvestContext'
import { formatCurrency } from '@/lib/formatters'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import {
  ChartContainer,
  ChartTooltipContent,
  ChartLegendContent,
} from '@/components/ui/chart'

export default function Relatorios() {
  const { assets, transactions } = useInvest()
  const totalIncome = assets.reduce((acc, a) => acc + a.monthlyIncome, 0)

  // Calculate Cash Flow Data
  const getCashFlowData = () => {
    // Group by month (mocking logic for demo purposes, normally would parse dates)
    // Using simple logic: last 6 months
    const months = ['Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']
    return months.map((month, idx) => {
      // Mock data distribution based on transactions if available, otherwise mock
      // Ideally we filter transactions by month.
      return {
        month,
        Entradas: Math.random() * 500 + 100, // Dividends
        Saidas: Math.random() * 3000 + 1000, // Purchases
      }
    })
  }

  const cashFlowData = getCashFlowData()

  // Risk Analysis Data
  const sectorData = assets.reduce(
    (acc, asset) => {
      const existing = acc.find((item) => item.name === asset.sector)
      const value = asset.price * asset.quantity
      if (existing) {
        existing.value += value
      } else {
        acc.push({ name: asset.sector, value })
      }
      return acc
    },
    [] as { name: string; value: number }[],
  )

  const typeData = assets.reduce(
    (acc, asset) => {
      const name = asset.type === 'FII' ? 'Fundos Imobiliários' : 'Ações'
      const existing = acc.find((item) => item.name === name)
      const value = asset.price * asset.quantity
      if (existing) {
        existing.value += value
      } else {
        acc.push({ name, value })
      }
      return acc
    },
    [] as { name: string; value: number }[],
  )

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold tracking-tight">
          Relatórios Detalhados
        </h2>
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" />
          Exportar PDF
        </Button>
      </div>

      <Tabs defaultValue="mensal" className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:w-[600px]">
          <TabsTrigger value="mensal">Mensal</TabsTrigger>
          <TabsTrigger value="fluxo">Fluxo de Caixa</TabsTrigger>
          <TabsTrigger value="risco">Análise de Risco</TabsTrigger>
          <TabsTrigger value="anual">Anual</TabsTrigger>
        </TabsList>

        <TabsContent value="mensal" className="mt-6 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Relatório de Performance - Mês Atual</CardTitle>
              <CardDescription>
                Resumo de proventos e valorização
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">
                    Proventos Recebidos
                  </span>
                  <span className="font-bold text-growth-green">
                    {formatCurrency(totalIncome)}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">
                    Aportes Realizados
                  </span>
                  <span className="font-bold">R$ 2.000,00</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-muted-foreground">
                    Resultado Líquido
                  </span>
                  <span className="font-bold text-xp-navy">
                    {formatCurrency(totalIncome + 2000)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="fluxo" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Fluxo de Caixa</CardTitle>
              <CardDescription>
                Entradas (Dividendos) vs Saídas (Aportes)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={{}} className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={cashFlowData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(val) => `R$${val}`}
                    />
                    <Tooltip
                      cursor={{ fill: 'transparent' }}
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="bg-background border rounded-lg p-3 shadow-lg text-sm">
                              <p className="font-bold mb-2">
                                {payload[0].payload.month}
                              </p>
                              <div className="text-growth-green">
                                Entradas:{' '}
                                {formatCurrency(payload[0].value as number)}
                              </div>
                              <div className="text-red-500">
                                Saídas:{' '}
                                {formatCurrency(payload[1].value as number)}
                              </div>
                            </div>
                          )
                        }
                        return null
                      }}
                    />
                    <Legend />
                    <Bar
                      dataKey="Entradas"
                      fill="#10B981"
                      radius={[4, 4, 0, 0]}
                    />
                    <Bar
                      dataKey="Saidas"
                      fill="#EF4444"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="risco" className="mt-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Exposição por Setor</CardTitle>
                <CardDescription>
                  Concentração setorial da carteira
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={{}} className="h-[300px] w-full">
                  <PieChart>
                    <Pie
                      data={sectorData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={60}
                      paddingAngle={2}
                    >
                      {sectorData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={`hsl(var(--chart-${(index % 5) + 1}))`}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ChartContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Exposição por Classe</CardTitle>
                <CardDescription>Ações vs FIIs</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={{}} className="h-[300px] w-full">
                  <PieChart>
                    <Pie
                      data={typeData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={0}
                    >
                      <Cell fill="#000B1C" /> {/* XP Navy */}
                      <Cell fill="#FBBF24" /> {/* XP Gold ish */}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="anual">
          <Card>
            <CardHeader>
              <CardTitle>Relatório Anual (Fiscal)</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Dados consolidados para Imposto de Renda estarão disponíveis
                aqui.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
