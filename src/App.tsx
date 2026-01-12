import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as Sonner } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import Layout from '@/components/Layout'
import Index from '@/pages/Index'
import FundosImobiliarios from '@/pages/FundosImobiliarios'
import Acoes from '@/pages/Acoes'
import Consolidado from '@/pages/Consolidado'
import Projecoes from '@/pages/Projecoes'
import Relatorios from '@/pages/Relatorios'
import Configuracoes from '@/pages/Configuracoes'
import Transacoes from '@/pages/Transacoes'
import Alerts from '@/pages/Alerts'
import NotFound from '@/pages/NotFound'
import { InvestProvider } from '@/context/InvestContext'

const App = () => (
  <InvestProvider>
    <BrowserRouter
      future={{ v7_startTransition: false, v7_relativeSplatPath: false }}
    >
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Index />} />
            <Route
              path="/fundos-imobiliarios"
              element={<FundosImobiliarios />}
            />
            <Route path="/acoes" element={<Acoes />} />
            <Route path="/transacoes" element={<Transacoes />} />
            <Route path="/consolidado" element={<Consolidado />} />
            <Route path="/projecoes" element={<Projecoes />} />
            <Route path="/relatorios" element={<Relatorios />} />
            <Route path="/alertas" element={<Alerts />} />
            <Route path="/configuracoes" element={<Configuracoes />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </TooltipProvider>
    </BrowserRouter>
  </InvestProvider>
)

export default App
