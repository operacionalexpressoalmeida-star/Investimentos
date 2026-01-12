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
import {
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Trash2,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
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
import { TransactionForm } from '@/components/TransactionForm'
import { useState } from 'react'

export default function Transacoes() {
  const { transactions, deleteTransaction } = useInvest()
  const [isOpen, setIsOpen] = useState(false)
  const [transactionToDelete, setTransactionToDelete] = useState<string | null>(
    null,
  )

  // Sort transactions by date desc
  const sortedTransactions = [...transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )

  const handleDeleteConfirm = () => {
    if (transactionToDelete) {
      deleteTransaction(transactionToDelete)
      setTransactionToDelete(null)
    }
  }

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
                <TableHead className="w-[50px]"></TableHead>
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
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      onClick={() => setTransactionToDelete(t.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                      <span className="sr-only">Excluir</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <AlertDialog
        open={!!transactionToDelete}
        onOpenChange={(open) => !open && setTransactionToDelete(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmar exclusão</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this transaction? This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              className="bg-destructive hover:bg-destructive/90"
            >
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
