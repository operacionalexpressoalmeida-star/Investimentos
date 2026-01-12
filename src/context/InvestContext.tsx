import React, { createContext, useContext, useState, ReactNode } from 'react'
import { AppState, Asset, UserSettings, Transaction } from '@/types'

const initialAssets: Asset[] = [
  {
    id: '1',
    ticker: 'HGLG11',
    sector: 'Logística',
    price: 162.5,
    quantity: 150,
    monthlyIncome: 165.0,
    type: 'FII',
    status: 'Alta',
  },
  {
    id: '2',
    ticker: 'KNCR11',
    sector: 'Papel',
    price: 101.2,
    quantity: 200,
    monthlyIncome: 210.0,
    type: 'FII',
    status: 'Neutro',
  },
  {
    id: '3',
    ticker: 'VISC11',
    sector: 'Shoppings',
    price: 118.9,
    quantity: 80,
    monthlyIncome: 76.0,
    type: 'FII',
    status: 'Baixa',
  },
  {
    id: '4',
    ticker: 'PETR4',
    sector: 'Petróleo e Gás',
    price: 36.5,
    quantity: 300,
    monthlyIncome: 0,
    type: 'ACAO',
    status: 'Alta',
    recommendation: 'Comprar',
  },
  {
    id: '5',
    ticker: 'VALE3',
    sector: 'Mineração',
    price: 68.2,
    quantity: 150,
    monthlyIncome: 0,
    type: 'ACAO',
    status: 'Baixa',
    recommendation: 'Aguardar',
  },
  {
    id: '6',
    ticker: 'ITUB4',
    sector: 'Financeiro',
    price: 33.1,
    quantity: 400,
    monthlyIncome: 12.0,
    type: 'ACAO',
    status: 'Neutro',
    recommendation: 'Comprar',
  },
]

const initialTransactions: Transaction[] = [
  {
    id: 't1',
    type: 'Dividendo',
    assetTicker: 'HGLG11',
    date: '2025-12-15',
    amount: 165.0,
  },
  {
    id: 't2',
    type: 'Compra',
    assetTicker: 'PETR4',
    date: '2025-12-10',
    amount: 3650.0,
  },
  {
    id: 't3',
    type: 'Dividendo',
    assetTicker: 'KNCR11',
    date: '2025-11-15',
    amount: 210.0,
  },
  {
    id: 't4',
    type: 'Compra',
    assetTicker: 'VALE3',
    date: '2025-11-05',
    amount: 3410.0,
  },
  {
    id: 't5',
    type: 'Dividendo',
    assetTicker: 'ITUB4',
    date: '2025-10-30',
    amount: 12.0,
  },
]

const initialSettings: UserSettings = {
  name: 'Investidor XP',
  profile: 'Moderado',
  goalYears: 6,
  targetMonthlyIncome: 5000,
}

interface InvestContextType extends AppState {
  addAsset: (asset: Omit<Asset, 'id'>) => void
  updateAsset: (id: string, asset: Partial<Asset>) => void
  updateSettings: (settings: Partial<UserSettings>) => void
}

const InvestContext = createContext<InvestContextType | undefined>(undefined)

export const InvestProvider = ({ children }: { children: ReactNode }) => {
  const [assets, setAssets] = useState<Asset[]>(initialAssets)
  const [transactions] = useState<Transaction[]>(initialTransactions)
  const [settings, setSettings] = useState<UserSettings>(initialSettings)

  const addAsset = (newAsset: Omit<Asset, 'id'>) => {
    const asset = { ...newAsset, id: Math.random().toString(36).substr(2, 9) }
    setAssets((prev) => [...prev, asset])
  }

  const updateAsset = (id: string, updatedAsset: Partial<Asset>) => {
    setAssets((prev) =>
      prev.map((asset) =>
        asset.id === id ? { ...asset, ...updatedAsset } : asset,
      ),
    )
  }

  const updateSettings = (newSettings: Partial<UserSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }))
  }

  return (
    <InvestContext.Provider
      value={{
        assets,
        transactions,
        settings,
        addAsset,
        updateAsset,
        updateSettings,
      }}
    >
      {children}
    </InvestContext.Provider>
  )
}

export const useInvest = () => {
  const context = useContext(InvestContext)
  if (!context) {
    throw new Error('useInvest must be used within an InvestProvider')
  }
  return context
}
