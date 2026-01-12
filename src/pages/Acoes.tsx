import { useInvest } from '@/context/InvestContext'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { formatCurrency } from '@/lib/formatters'
import { BarChart3, TrendingDown, TrendingUp } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { useState } from 'react'

export default function Acoes() {
  const { assets } = useInvest()
  const acoes = assets.filter((a) => a.type === 'ACAO')
  const [filter, setFilter] = useState('')

  const filteredAcoes = acoes.filter((acao) =>
    acao.ticker.toLowerCase().includes(filter.toLowerCase()),
  )

  const totalInvested = acoes.reduce((acc, a) => acc + a.price * a.quantity, 0)

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Total em Ações
            </CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(totalInvested)}
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-xp-navy to-slate-900 text-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-white/80">
              Recomendação Geral
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-xp-gold">Manter Aporte</div>
            <p className="text-xs text-white/60">Foco em setores perenes</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row justify-between gap-4">
            <CardTitle>Minha Carteira de Ações</CardTitle>
            <div className="flex gap-2">
              <Input
                placeholder="Buscar ação..."
                className="max-w-[200px]"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Papel</TableHead>
                <TableHead>Setor</TableHead>
                <TableHead className="text-right">Valor Unit.</TableHead>
                <TableHead className="text-right">Qtd</TableHead>
                <TableHead className="text-right">Valor Total</TableHead>
                <TableHead className="text-right">Renda (JCP/Div)</TableHead>
                <TableHead className="text-center">Recomendação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAcoes.map((acao) => (
                <TableRow key={acao.id} className="group hover:bg-muted/50">
                  <TableCell className="font-bold text-xp-navy">
                    {acao.ticker}
                  </TableCell>
                  <TableCell>{acao.sector}</TableCell>
                  <TableCell className="text-right">
                    {formatCurrency(acao.price)}
                  </TableCell>
                  <TableCell className="text-right">{acao.quantity}</TableCell>
                  <TableCell className="text-right font-medium">
                    {formatCurrency(acao.price * acao.quantity)}
                  </TableCell>
                  <TableCell className="text-right text-growth-green">
                    {formatCurrency(acao.monthlyIncome)}
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge
                      className={
                        acao.recommendation === 'Comprar'
                          ? 'bg-growth-green hover:bg-growth-green/80'
                          : acao.recommendation === 'Vender'
                            ? 'bg-destructive hover:bg-destructive/80'
                            : 'bg-xp-gold text-xp-navy hover:bg-xp-gold/80'
                      }
                    >
                      {acao.recommendation}
                    </Badge>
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
