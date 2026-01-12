import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from '@/components/ui/sidebar'
import {
  PieChart,
  Building2,
  TrendingUp,
  Layers,
  LineChart,
  FileText,
  Settings,
  LogOut,
  History,
  Bell,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { useInvest } from '@/context/InvestContext'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export function AppSidebar() {
  const location = useLocation()
  const { settings } = useInvest()

  const items = [
    {
      title: 'Dashboard',
      url: '/',
      icon: PieChart,
    },
    {
      title: 'Fundos Imobiliários',
      url: '/fundos-imobiliarios',
      icon: Building2,
    },
    {
      title: 'Ações Brasileiras',
      url: '/acoes',
      icon: TrendingUp,
    },
    {
      title: 'Transações',
      url: '/transacoes',
      icon: History,
    },
    {
      title: 'Consolidado',
      url: '/consolidado',
      icon: Layers,
    },
    {
      title: 'Projeções',
      url: '/projecoes',
      icon: LineChart,
    },
    {
      title: 'Relatórios',
      url: '/relatorios',
      icon: FileText,
    },
    {
      title: 'Alertas',
      url: '/alertas',
      icon: Bell,
    },
    {
      title: 'Configurações',
      url: '/configuracoes',
      icon: Settings,
    },
  ]

  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-border bg-xp-navy text-white"
    >
      <SidebarHeader className="h-16 flex items-center justify-center border-b border-white/10 px-4">
        <div className="flex items-center gap-2 w-full group-data-[collapsible=icon]:justify-center">
          <div className="h-8 w-8 rounded bg-xp-gold flex items-center justify-center shrink-0">
            <span className="font-bold text-xp-navy">GI</span>
          </div>
          <span className="font-semibold truncate group-data-[collapsible=icon]:hidden text-white">
            Gestão Inv.
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu className="p-2 gap-2">
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                tooltip={item.title}
                isActive={location.pathname === item.url}
                className={cn(
                  'hover:bg-white/10 text-gray-300 hover:text-white data-[active=true]:bg-xp-gold data-[active=true]:text-xp-navy transition-colors',
                  location.pathname === item.url &&
                    'bg-xp-gold text-xp-navy hover:bg-xp-gold/90 hover:text-xp-navy font-semibold',
                )}
              >
                <Link to={item.url}>
                  <item.icon />
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarSeparator className="bg-white/10" />
      <SidebarFooter className="p-4">
        <div className="flex items-center gap-3 group-data-[collapsible=icon]:justify-center overflow-hidden">
          <Avatar className="h-9 w-9 border border-white/20">
            <AvatarImage
              src="https://img.usecurling.com/ppl/thumbnail?gender=male"
              alt="User"
            />
            <AvatarFallback>XP</AvatarFallback>
          </Avatar>
          <div className="flex flex-col truncate group-data-[collapsible=icon]:hidden">
            <span className="text-sm font-medium text-white">
              {settings.name}
            </span>
            <span className="text-xs text-gray-400 truncate">
              Perfil: {settings.profile}
            </span>
          </div>
        </div>
        <button className="flex items-center gap-2 mt-4 text-xs text-gray-400 hover:text-white transition-colors group-data-[collapsible=icon]:justify-center">
          <LogOut className="h-4 w-4" />
          <span className="group-data-[collapsible=icon]:hidden">Sair</span>
        </button>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
