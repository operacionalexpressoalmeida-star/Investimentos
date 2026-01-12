import { useInvest } from '@/context/InvestContext'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/lib/formatters'
import { Plus, ArrowUpRight, ArrowDownRight, DollarSign } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { TransactionForm } from '@/components/TransactionForm'
import { useState } from 'react'

export default function Transacoes() {
  const { transactions } = useInvest()
  const [isOpen, setIsOpen] = useState(false)

  // Sort transactions by date desc
  const sortedTransactions = [...transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Transações</h2>
          <p className="text-muted-foreground">
            Gerencie e visualize todo o histórico de movimentações.
          </p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="bg-xp-navy text-white hover:bg-xp-navy/90">
              <Plus className="h-4 w-4 mr-2" />
              Nova Transação
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Registrar Movimentação</DialogTitle>
              <DialogDescription>
                Lance compras, vendas ou proventos recebidos.
              </DialogDescription>
            </DialogHeader>
            <TransactionForm onClose={() => setIsOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Histórico Recente</CardTitle>
          <CardDescription>
            Todas as operações registradas manualmente.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Data</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Ativo</TableHead>
                <TableHead className="text-right">Qtd</TableHead>
                <TableHead className="text-right">Preço Unit.</TableHead>
                <TableHead className="text-right">Valor Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedTransactions.map((t) => (
                <TableRow key={t.id} className="group hover:bg-muted/50">
                  <TableCell>
                    {new Date(t.date).toLocaleDateString('pt-BR')}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {t.type === 'Compra' && (
                        <ArrowDownRight className="h-4 w-4 text-red-500" />
                      )}
                      {t.type === 'Venda' && (
                        <ArrowUpRight className="h-4 w-4 text-growth-green" />
                      )}
                      {t.type === 'Dividendo' && (
                        <DollarSign className="h-4 w-4 text-growth-green" />
                      )}
                      <span
                        className={cn(
                          'font-medium',
                          t.type === 'Compra' && 'text-red-700',
                          t.type === 'Venda' && 'text-growth-green',
                          t.type === 'Dividendo' && 'text-growth-green',
                        )}
                      >
                        {t.type}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="font-bold text-xp-navy">
                    {t.assetTicker}
                  </TableCell>
                  <TableCell className="text-right">
                    {t.quantity ? t.quantity : '-'}
                  </TableCell>
                  <TableCell className="text-right">
                    {t.unitPrice ? formatCurrency(t.unitPrice) : '-'}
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
