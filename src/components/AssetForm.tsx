import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Asset, AssetType } from '@/types'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { useEffect } from 'react'
import { useInvest } from '@/context/InvestContext'
import { useToast } from '@/hooks/use-toast'

const formSchema = z.object({
  ticker: z.string().min(2, 'Ticker deve ter pelo menos 2 caracteres'),
  type: z.enum(['FII', 'ACAO']),
  sector: z.string().min(2, 'Setor é obrigatório'),
  price: z.coerce.number().min(0, 'Preço deve ser positivo'),
  quantity: z.coerce.number().min(1, 'Quantidade deve ser positiva'),
  monthlyIncome: z.coerce.number().min(0),
  status: z.enum(['Alta', 'Baixa', 'Neutro']),
})

interface AssetFormProps {
  asset?: Asset
  onClose: () => void
}

export function AssetForm({ asset, onClose }: AssetFormProps) {
  const { addAsset, updateAsset } = useInvest()
  const { toast } = useToast()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ticker: asset?.ticker || '',
      type: asset?.type || 'ACAO',
      sector: asset?.sector || '',
      price: asset?.price || 0,
      quantity: asset?.quantity || 0,
      monthlyIncome: asset?.monthlyIncome || 0,
      status: asset?.status || 'Neutro',
    },
  })

  // Reset form when asset changes (for edit mode)
  useEffect(() => {
    if (asset) {
      form.reset({
        ticker: asset.ticker,
        type: asset.type,
        sector: asset.sector,
        price: asset.price,
        quantity: asset.quantity,
        monthlyIncome: asset.monthlyIncome,
        status: asset.status,
      })
    }
  }, [asset, form])

  function onSubmit(values: z.infer<typeof formSchema>) {
    if (asset) {
      updateAsset(asset.id, values)
      toast({
        title: 'Ativo atualizado',
        description: `${values.ticker} foi atualizado com sucesso.`,
      })
    } else {
      addAsset(values)
      toast({
        title: 'Ativo criado',
        description: `${values.ticker} adicionado à carteira.`,
      })
    }
    onClose()
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="ticker"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Ticker</FormLabel>
                <FormControl>
                  <Input placeholder="PETR4" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tipo</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="ACAO">Ação</SelectItem>
                    <SelectItem value="FII">Fundo Imobiliário</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="sector"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Setor</FormLabel>
              <FormControl>
                <Input placeholder="Ex: Financeiro" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="price"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Preço (R$)</FormLabel>
                <FormControl>
                  <Input type="number" step="0.01" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="quantity"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Quantidade</FormLabel>
                <FormControl>
                  <Input type="number" step="1" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="monthlyIncome"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Renda Mensal Est. (R$)</FormLabel>
                <FormControl>
                  <Input type="number" step="0.01" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Status</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="Alta">Alta</SelectItem>
                    <SelectItem value="Neutro">Neutro</SelectItem>
                    <SelectItem value="Baixa">Baixa</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit">{asset ? 'Salvar' : 'Adicionar'}</Button>
        </div>
      </form>
    </Form>
  )
}
