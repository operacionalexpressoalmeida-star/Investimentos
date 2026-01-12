import { useInvest } from '@/context/InvestContext'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { useToast } from '@/hooks/use-toast'
import { useEffect } from 'react'

export default function Configuracoes() {
  const { settings, updateSettings } = useInvest()
  const { toast } = useToast()

  const handleSave = () => {
    toast({
      title: 'Configurações salvas',
      description: 'Suas preferências foram atualizadas com sucesso.',
    })
  }

  // Auto calculate contribution if enabled
  useEffect(() => {
    if (
      settings.autoUpdateContribution &&
      settings.monthlyIncome &&
      settings.savingsPercentage
    ) {
      // Logic to update contribution goal or just inform user
      // For now, we assume this effect handles side calculations if needed
    }
  }, [
    settings.autoUpdateContribution,
    settings.monthlyIncome,
    settings.savingsPercentage,
  ])

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Configurações</h2>
        <p className="text-muted-foreground">
          Gerencie seu perfil e metas de investimento.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Perfil do Investidor</CardTitle>
          <CardDescription>
            Isso ajusta as simulações e recomendações automáticas.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Nome de Exibição</Label>
            <Input
              id="name"
              defaultValue={settings.name}
              onChange={(e) => updateSettings({ name: e.target.value })}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="profile">Perfil de Risco</Label>
            <Select
              defaultValue={settings.profile}
              onValueChange={(v: any) => updateSettings({ profile: v })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione o perfil" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Conservador">Conservador</SelectItem>
                <SelectItem value="Moderado">Moderado</SelectItem>
                <SelectItem value="Agressivo">Agressivo</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Metas Dinâmicas</CardTitle>
          <CardDescription>
            Defina sua renda para cálculo automático de aportes.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between space-x-2 border p-4 rounded-lg">
            <div className="space-y-0.5">
              <Label>Cálculo Automático</Label>
              <p className="text-xs text-muted-foreground">
                Ajustar meta de aporte baseado na renda
              </p>
            </div>
            <Switch
              checked={settings.autoUpdateContribution}
              onCheckedChange={(c) =>
                updateSettings({ autoUpdateContribution: c })
              }
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="income">Renda Mensal (R$)</Label>
              <Input
                id="income"
                type="number"
                defaultValue={settings.monthlyIncome}
                onChange={(e) =>
                  updateSettings({ monthlyIncome: Number(e.target.value) })
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="percentage">Meta de Poupança (%)</Label>
              <Input
                id="percentage"
                type="number"
                defaultValue={settings.savingsPercentage}
                onChange={(e) =>
                  updateSettings({ savingsPercentage: Number(e.target.value) })
                }
              />
            </div>
          </div>
          {settings.autoUpdateContribution &&
            settings.monthlyIncome &&
            settings.savingsPercentage && (
              <div className="p-3 bg-muted rounded-md text-sm text-center">
                Meta Sugerida de Aporte:{' '}
                <span className="font-bold text-growth-green">
                  {(
                    (settings.monthlyIncome * settings.savingsPercentage) /
                    100
                  ).toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                  })}
                </span>
              </div>
            )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Objetivo Final</CardTitle>
          <CardDescription>
            Defina seus objetivos para o longo prazo.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="goal">Prazo da Meta (Anos)</Label>
              <Input
                id="goal"
                type="number"
                defaultValue={settings.goalYears}
                disabled
                className="bg-muted"
              />
              <p className="text-[0.8rem] text-muted-foreground">
                Fixado em 6 anos para este projeto.
              </p>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="targetIncome">Renda Mensal Alvo (R$)</Label>
              <Input
                id="targetIncome"
                type="number"
                defaultValue={settings.targetMonthlyIncome}
                onChange={(e) =>
                  updateSettings({
                    targetMonthlyIncome: Number(e.target.value),
                  })
                }
              />
            </div>
          </div>
        </CardContent>
        <Separator />
        <CardFooter className="pt-6 flex justify-end">
          <Button
            onClick={handleSave}
            className="bg-xp-navy text-white hover:bg-xp-navy/90"
          >
            Salvar Alterações
          </Button>
        </CardFooter>
      </Card>

      <div className="text-center text-sm text-muted-foreground pt-4">
        Integração XP Investimentos:{' '}
        <span className="text-green-600 font-medium">Ativa • v1.2.0</span>
      </div>
    </div>
  )
}
