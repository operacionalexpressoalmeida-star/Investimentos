import { useInvest } from '@/context/InvestContext'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatCurrency, formatPercentage } from '@/lib/formatters'
import {
  TrendingUp,
  DollarSign,
  Target,
  ArrowUpRight,
  Wallet,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from 'recharts'
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { cn } from '@/lib/utils'

export default function Index() {
  const { assets, transactions, settings } = useInvest()

  const totalWealth = assets.reduce(
    (acc, asset) => acc + asset.price * asset.quantity,
    0,
  )
  const totalIncome =
    assets.reduce((acc, asset) => acc + asset.monthlyIncome, 0) || 0
  const projectedWealth = totalWealth * Math.pow(1.008, settings.goalYears * 12) // 0.8% monthly growth

  // Chart Data Preparation
  const evolutionData = Array.from({ length: 6 }, (_, i) => ({
    month: `Mês ${i + 1}`,
    actual: totalWealth * (1 + i * 0.02), // Mock historical
    projected: totalWealth * (1 + i * 0.008), // Mock goal
  }))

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

  const assetData = assets
    .map((asset) => ({
      name: asset.ticker,
      value: asset.price * asset.quantity,
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5)

  const chartConfig = {
    actual: {
      label: 'Patrimônio Atual',
      color: 'hsl(var(--chart-1))',
    },
    projected: {
      label: 'Meta Projetada',
      color: 'hsl(var(--chart-2))',
    },
  } satisfies ChartConfig

  return (
    <div className="space-y-8">
      {/* KPI Row */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-t-4 border-t-xp-gold shadow-elevation hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Patrimônio Total
            </CardTitle>
            <Wallet className="h-4 w-4 text-xp-navy" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold animate-fade-in-up">
              {formatCurrency(totalWealth)}
            </div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center">
              <ArrowUpRight className="h-3 w-3 text-growth-green mr-1" />
              <span className="text-growth-green font-medium">+2.5%</span> vs.
              mês anterior
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-subtle hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Renda Mensal (Atual)
            </CardTitle>
            <DollarSign className="h-4 w-4 text-growth-green" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold animate-fade-in-up delay-75">
              {formatCurrency(totalIncome)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Yield on Cost estimado:{' '}
              <span className="font-medium text-foreground">
                {formatPercentage((totalIncome / totalWealth) * 100)}
              </span>
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-subtle hover:shadow-md transition-shadow bg-xp-navy text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-white/70">
              Projeção 6 Anos
            </CardTitle>
            <Target className="h-4 w-4 text-xp-gold" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-xp-gold animate-fade-in-up delay-150">
              {formatCurrency(projectedWealth)}
            </div>
            <p className="text-xs text-white/60 mt-1">
              Baseado no perfil {settings.profile}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 shadow-subtle">
          <CardHeader>
            <CardTitle>Evolução Patrimonial</CardTitle>
          </CardHeader>
          <CardContent className="pl-0">
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <AreaChart data={evolutionData}>
                <defs>
                  <linearGradient id="fillActual" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor="var(--color-actual)"
                      stopOpacity={0.8}
                    />
                    <stop
                      offset="95%"
                      stopColor="var(--color-actual)"
                      stopOpacity={0.1}
                    />
                  </linearGradient>
                  <linearGradient
                    id="fillProjected"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor="var(--color-projected)"
                      stopOpacity={0.8}
                    />
                    <stop
                      offset="95%"
                      stopColor="var(--color-projected)"
                      stopOpacity={0.1}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `R$${value / 1000}k`}
                  width={60}
                />
                <ChartTooltip
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Area
                  dataKey="projected"
                  type="natural"
                  fill="url(#fillProjected)"
                  fillOpacity={0.4}
                  stroke="var(--color-projected)"
                  stackId="a"
                />
                <Area
                  dataKey="actual"
                  type="natural"
                  fill="url(#fillActual)"
                  fillOpacity={0.4}
                  stroke="var(--color-actual)"
                  stackId="a"
                />
                <ChartLegend content={<ChartLegendContent />} />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card className="col-span-3 shadow-subtle">
          <CardHeader>
            <CardTitle>Distribuição por Setor</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={{}} className="h-[300px] w-full">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                <Pie
                  data={sectorData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={60}
                  strokeWidth={5}
                >
                  {sectorData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={`hsl(var(--chart-${(index % 5) + 1}))`}
                    />
                  ))}
                </Pie>
                <ChartLegend content={<ChartLegendContent />} />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="shadow-subtle">
        <CardHeader>
          <CardTitle>Atividade Recente</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Data</TableHead>
                <TableHead>Ativo</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead className="text-right">Valor</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((t) => (
                <TableRow key={t.id} className="hover:bg-muted/50">
                  <TableCell>
                    {new Date(t.date).toLocaleDateString('pt-BR')}
                  </TableCell>
                  <TableCell className="font-medium">{t.assetTicker}</TableCell>
                  <TableCell>
                    <span
                      className={cn(
                        'px-2 py-1 rounded-full text-xs font-semibold',
                        t.type === 'Compra' && 'bg-blue-100 text-blue-700',
                        t.type === 'Venda' && 'bg-red-100 text-red-700',
                        t.type === 'Dividendo' && 'bg-green-100 text-green-700',
                      )}
                    >
                      {t.type}
                    </span>
                  </TableCell>
                  <TableCell
                    className={cn(
                      'text-right font-medium',
                      t.type === 'Compra'
                        ? 'text-red-600'
                        : 'text-growth-green',
                    )}
                  >
                    {t.type === 'Compra' ? '-' : '+'}
                    {formatCurrency(t.amount)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
