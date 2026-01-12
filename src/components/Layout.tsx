import { Outlet, useLocation } from 'react-router-dom'
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar'
import { AppSidebar } from './AppSidebar'
import { useInvest } from '@/context/InvestContext'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { AssetForm } from '@/components/AssetForm'
import { useState } from 'react'

export default function Layout() {
  const { assets, settings } = useInvest()
  const location = useLocation()
  const [isNewAssetOpen, setIsNewAssetOpen] = useState(false)

  const totalWealth = assets.reduce(
    (acc, asset) => acc + asset.price * asset.quantity,
    0,
  )
  const currentGoalProgress = (totalWealth / 1000000) * 100 // Mock goal 1M

  const getPageTitle = (path: string) => {
    switch (path) {
      case '/':
        return 'Dashboard'
      case '/fundos-imobiliarios':
        return 'Fundos Imobiliários'
      case '/acoes':
        return 'Ações Brasileiras'
      case '/consolidado':
        return 'Consolidado'
      case '/projecoes':
        return 'Projeções 6 Anos'
      case '/relatorios':
        return 'Relatórios'
      case '/configuracoes':
        return 'Configurações'
      case '/transacoes':
        return 'Histórico de Transações'
      case '/alertas':
        return 'Central de Alertas'
      default:
        return 'Gestão de Investimentos'
    }
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="bg-[#F8FAFC] flex flex-col min-h-screen transition-all duration-300">
        <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b bg-background/80 backdrop-blur-md px-4 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-14">
          <div className="flex items-center gap-2 mr-auto">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <h1 className="text-sm font-semibold text-foreground hidden md:block">
              {getPageTitle(location.pathname)}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-xs text-muted-foreground">
                Custódia: XP Investimentos
              </span>
              <span className="text-xs font-medium text-xp-navy">
                {settings.profile}
              </span>
            </div>
            <Dialog open={isNewAssetOpen} onOpenChange={setIsNewAssetOpen}>
              <DialogTrigger asChild>
                <Button
                  size="sm"
                  className="bg-xp-gold text-xp-navy hover:bg-xp-gold/90"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  <span className="hidden sm:inline">Novo Ativo</span>
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Adicionar Novo Ativo</DialogTitle>
                  <DialogDescription>
                    Insira os detalhes do ativo para adicionar à sua carteira.
                  </DialogDescription>
                </DialogHeader>
                <AssetForm onClose={() => setIsNewAssetOpen(false)} />
              </DialogContent>
            </Dialog>
          </div>
        </header>
        <main className="flex-1 overflow-x-hidden p-4 md:p-6 lg:p-8 max-w-[1400px] w-full mx-auto animate-fade-in">
          <Outlet />
        </main>
        <footer className="border-t bg-white p-4 text-center text-sm text-muted-foreground">
          <div className="flex flex-col md:flex-row justify-between items-center max-w-[1400px] mx-auto">
            <div className="mb-2 md:mb-0">
              Meta 6 Anos:{' '}
              <span className="font-medium text-growth-green">
                {currentGoalProgress.toFixed(1)}%
              </span>{' '}
              concluída
            </div>
            <div className="text-xs">
              As informações exibidas são simulações e não garantem
              rentabilidade futura.
            </div>
          </div>
        </footer>
      </SidebarInset>
    </SidebarProvider>
  )
}
