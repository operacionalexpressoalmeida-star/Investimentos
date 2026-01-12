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
import { formatCurrency, formatPercentage } from '@/lib/formatters'
import {
  Building,
  TrendingDown,
  TrendingUp,
  Minus,
  MoreHorizontal,
  Pencil,
  Trash2,
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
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

export default function FundosImobiliarios() {
  const { assets, deleteAsset } = useInvest()
  const fiis = assets.filter((a) => a.type === 'FII')
  const [filter, setFilter] = useState('')
  const [sectorFilter, setSectorFilter] = useState('all')
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null)
  const [deletingAsset, setDeletingAsset] = useState<string | null>(null)

  const filteredFiis = fiis.filter(
    (fii) =>
      fii.ticker.toLowerCase().includes(filter.toLowerCase()) &&
      (sectorFilter === 'all' || fii.sector === sectorFilter),
  )

  const totalInvested = fiis.reduce((acc, f) => acc + f.price * f.quantity, 0)
  const averageYield =
    fiis.reduce((acc, f) => acc + f.monthlyIncome / (f.price * f.quantity), 0) /
    (fiis.length || 1)

  const uniqueSectors = Array.from(new Set(fiis.map((f) => f.sector)))

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total em FIIs</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(totalInvested)}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Dividend Yield Médio
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-growth-green">
              {formatPercentage(averageYield * 100)}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row justify-between gap-4">
            <CardTitle>Meus Fundos Imobiliários</CardTitle>
            <div className="flex gap-2">
              <Input
                placeholder="Filtrar por ticker..."
                className="max-w-[200px]"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
              <Select value={sectorFilter} onValueChange={setSectorFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Setor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os Setores</SelectItem>
                  {uniqueSectors.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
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
                <TableHead className="text-right">Renda Mensal</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredFiis.map((fii) => (
                <TableRow key={fii.id} className="group">
                  <TableCell className="font-bold text-xp-navy">
                    {fii.ticker}
                  </TableCell>
                  <TableCell>{fii.sector}</TableCell>
                  <TableCell className="text-right">
                    {formatCurrency(fii.price)}
                  </TableCell>
                  <TableCell className="text-right">{fii.quantity}</TableCell>
                  <TableCell className="text-right font-medium">
                    {formatCurrency(fii.price * fii.quantity)}
                  </TableCell>
                  <TableCell className="text-right text-growth-green">
                    {formatCurrency(fii.monthlyIncome)}
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge
                      variant={
                        fii.status === 'Alta'
                          ? 'default'
                          : fii.status === 'Baixa'
                            ? 'destructive'
                            : 'secondary'
                      }
                      className={
                        fii.status === 'Alta'
                          ? 'bg-green-100 text-green-800 hover:bg-green-200'
                          : ''
                      }
                    >
                      {fii.status === 'Alta' && (
                        <TrendingUp className="h-3 w-3 mr-1" />
                      )}
                      {fii.status === 'Baixa' && (
                        <TrendingDown className="h-3 w-3 mr-1" />
                      )}
                      {fii.status === 'Neutro' && (
                        <Minus className="h-3 w-3 mr-1" />
                      )}
                      {fii.status}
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
                        <DropdownMenuItem onClick={() => setEditingAsset(fii)}>
                          <Pencil className="mr-2 h-4 w-4" /> Editar
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => setDeletingAsset(fii.id)}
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
            <DialogTitle>Editar Ativo</DialogTitle>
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
