import { useInvest } from '@/context/InvestContext'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { formatCurrency } from '@/lib/formatters'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart'
import { PieChart, Pie, Cell } from 'recharts'
import { Progress } from '@/components/ui/progress'

export default function Consolidado() {
  const { assets } = useInvest()

  const totalFIIs = assets
    .filter((a) => a.type === 'FII')
    .reduce((acc, a) => acc + a.price * a.quantity, 0)
  const totalAcoes = assets
    .filter((a) => a.type === 'ACAO')
    .reduce((acc, a) => acc + a.price * a.quantity, 0)
  const totalWealth = totalFIIs + totalAcoes

  const data = [
    {
      name: 'Fundos Imobiliários',
      value: totalFIIs,
      color: 'hsl(var(--chart-1))',
    },
    {
      name: 'Ações Brasileiras',
      value: totalAcoes,
      color: 'hsl(var(--chart-2))',
    },
  ]

  const suggestedAllocation = { fiis: 60, acoes: 40 } // Mock suggestion
  const currentAllocation = {
    fiis: (totalFIIs / totalWealth) * 100,
    acoes: (totalAcoes / totalWealth) * 100,
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">Visão Consolidada</h2>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Alocação por Classe</CardTitle>
            <CardDescription>Distribuição atual do patrimônio</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <ChartContainer config={{}} className="h-[300px] w-full">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent />} />
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={80}
                  paddingAngle={5}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <ChartLegend content={<ChartLegendContent />} />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Patrimônio Geral</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-xp-navy">
                {formatCurrency(totalWealth)}
              </div>
              <p className="text-muted-foreground mt-2">
                Total investido em {assets.length} ativos.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Rebalanceamento da Carteira</CardTitle>
              <CardDescription>
                Sugestão vs. Atual para novos aportes
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>FIIs (Meta: {suggestedAllocation.fiis}%)</span>
                  <span
                    className={
                      currentAllocation.fiis > suggestedAllocation.fiis
                        ? 'text-red-500'
                        : 'text-green-500'
                    }
                  >
                    {currentAllocation.fiis.toFixed(1)}%
                  </span>
                </div>
                <Progress value={currentAllocation.fiis} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Ações (Meta: {suggestedAllocation.acoes}%)</span>
                  <span
                    className={
                      currentAllocation.acoes > suggestedAllocation.acoes
                        ? 'text-red-500'
                        : 'text-green-500'
                    }
                  >
                    {currentAllocation.acoes.toFixed(1)}%
                  </span>
                </div>
                <Progress value={currentAllocation.acoes} className="h-2" />
              </div>

              <div className="mt-4 p-4 bg-muted rounded-lg text-sm">
                <strong>Sugestão: </strong>
                {currentAllocation.fiis < suggestedAllocation.fiis
                  ? 'Seu próximo aporte deve ser direcionado para Fundos Imobiliários para equilibrar a carteira.'
                  : 'Seu próximo aporte deve ser direcionado para Ações para equilibrar a carteira.'}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
