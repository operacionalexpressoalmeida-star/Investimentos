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

export default function Relatorios() {
  const { assets } = useInvest()
  const totalIncome = assets.reduce((acc, a) => acc + a.monthlyIncome, 0)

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
        <TabsList className="grid w-full grid-cols-4 lg:w-[400px]">
          <TabsTrigger value="mensal">Mensal</TabsTrigger>
          <TabsTrigger value="anual">Anual</TabsTrigger>
          <TabsTrigger value="ativo">Por Ativo</TabsTrigger>
          <TabsTrigger value="setor">Por Setor</TabsTrigger>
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

        <TabsContent value="ativo">
          <Card>
            <CardHeader>
              <CardTitle>Histórico por Ativo</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Selecione um ativo para ver o histórico detalhado de transações.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="setor">
          <Card>
            <CardHeader>
              <CardTitle>Exposição Setorial</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Análise de risco por concentração de setor.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
