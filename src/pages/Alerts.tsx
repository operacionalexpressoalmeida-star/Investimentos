import { useInvest } from '@/context/InvestContext'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Bell, Trash2, Plus } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Switch } from '@/components/ui/switch'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useState } from 'react'
import { formatCurrency } from '@/lib/formatters'
import { useToast } from '@/hooks/use-toast'

export default function Alerts() {
  const { alerts, assets, addAlert, removeAlert, toggleAlert } = useInvest()
  const [isOpen, setIsOpen] = useState(false)
  const { toast } = useToast()

  // Form state
  const [selectedAsset, setSelectedAsset] = useState('')
  const [alertType, setAlertType] = useState<
    'PRICE_ABOVE' | 'PRICE_BELOW' | 'DIVIDEND'
  >('PRICE_ABOVE')
  const [targetPrice, setTargetPrice] = useState('')

  const handleAddAlert = () => {
    if (!selectedAsset) return

    addAlert({
      assetTicker: selectedAsset,
      type: alertType,
      targetPrice: alertType !== 'DIVIDEND' ? Number(targetPrice) : undefined,
      active: true,
    })
    setIsOpen(false)
    setSelectedAsset('')
    setTargetPrice('')
    toast({
      title: 'Alerta criado',
      description: 'Você será notificado quando a condição for atingida.',
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            Central de Alertas
          </h2>
          <p className="text-muted-foreground">
            Configure gatilhos para preços e notificações de dividendos.
          </p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="bg-xp-navy text-white hover:bg-xp-navy/90">
              <Plus className="h-4 w-4 mr-2" />
              Novo Alerta
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Criar Novo Alerta</DialogTitle>
              <DialogDescription>
                Defina as condições para ser notificado.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Ativo</Label>
                <Select value={selectedAsset} onValueChange={setSelectedAsset}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o ativo" />
                  </SelectTrigger>
                  <SelectContent>
                    {assets.map((a) => (
                      <SelectItem key={a.id} value={a.ticker}>
                        {a.ticker}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Tipo de Alerta</Label>
                <Select
                  value={alertType}
                  onValueChange={(v: any) => setAlertType(v)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PRICE_ABOVE">Preço Acima de</SelectItem>
                    <SelectItem value="PRICE_BELOW">Preço Abaixo de</SelectItem>
                    <SelectItem value="DIVIDEND">
                      Pagamento de Dividendo
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {alertType !== 'DIVIDEND' && (
                <div className="space-y-2">
                  <Label>Preço Alvo (R$)</Label>
                  <Input
                    type="number"
                    value={targetPrice}
                    onChange={(e) => setTargetPrice(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
              )}
              <Button onClick={handleAddAlert} className="w-full mt-4">
                Salvar Alerta
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Meus Alertas</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ativo</TableHead>
                <TableHead>Condição</TableHead>
                <TableHead>Valor Alvo</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {alerts.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="text-center py-8 text-muted-foreground"
                  >
                    Nenhum alerta configurado.
                  </TableCell>
                </TableRow>
              )}
              {alerts.map((alert) => (
                <TableRow key={alert.id}>
                  <TableCell className="font-bold text-xp-navy">
                    {alert.assetTicker}
                  </TableCell>
                  <TableCell>
                    {alert.type === 'PRICE_ABOVE' && 'Preço Acima'}
                    {alert.type === 'PRICE_BELOW' && 'Preço Abaixo'}
                    {alert.type === 'DIVIDEND' && 'Pagamento de Proventos'}
                  </TableCell>
                  <TableCell>
                    {alert.targetPrice
                      ? formatCurrency(alert.targetPrice)
                      : '-'}
                  </TableCell>
                  <TableCell className="text-center">
                    <Switch
                      checked={alert.active}
                      onCheckedChange={() => toggleAlert(alert.id)}
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeAlert(alert.id)}
                      className="text-destructive hover:text-destructive/80"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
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
