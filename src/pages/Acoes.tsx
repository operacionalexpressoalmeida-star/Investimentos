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
import { BarChart3, MoreHorizontal, Pencil, Trash2 } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { useState } from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { AssetForm } from '@/components/AssetForm'
import { Asset } from '@/types'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'

export default function Acoes() {
  const { assets, deleteAsset } = useInvest()
  const acoes = assets.filter((a) => a.type === 'ACAO')
  const [filter, setFilter] = useState('')
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null)
  const [deletingAsset, setDeletingAsset] = useState<string | null>(null)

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
                <TableHead className="text-right">Ações</TableHead>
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
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Ações</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => setEditingAsset(acao)}>
                          <Pencil className="mr-2 h-4 w-4" /> Editar
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => setDeletingAsset(acao.id)}
                          className="text-red-600"
                        >
                          <Trash2 className="mr-2 h-4 w-4" /> Excluir
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog
        open={!!editingAsset}
        onOpenChange={(open) => !open && setEditingAsset(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar Ação</DialogTitle>
            <DialogDescription>
              Atualize as informações do seu ativo.
            </DialogDescription>
          </DialogHeader>
          {editingAsset && (
            <AssetForm
              asset={editingAsset}
              onClose={() => setEditingAsset(null)}
            />
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={!!deletingAsset}
        onOpenChange={(open) => !open && setDeletingAsset(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação não pode ser desfeita. Isso excluirá permanentemente o
              ativo da sua carteira.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (deletingAsset) deleteAsset(deletingAsset)
                setDeletingAsset(null)
              }}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
