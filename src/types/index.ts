export type AssetType = 'FII' | 'ACAO'

export interface Asset {
  id: string
  ticker: string
  sector: string
  price: number
  quantity: number
  monthlyIncome: number
  type: AssetType
  status: 'Alta' | 'Baixa' | 'Neutro'
  recommendation?: 'Comprar' | 'Aguardar' | 'Vender'
}

export interface Transaction {
  id: string
  type: 'Compra' | 'Venda' | 'Dividendo'
  assetTicker: string
  date: string
  amount: number
  quantity?: number
  unitPrice?: number
}

export interface Alert {
  id: string
  assetTicker: string
  type: 'PRICE_ABOVE' | 'PRICE_BELOW' | 'DIVIDEND'
  targetPrice?: number
  active: boolean
}

export interface UserSettings {
  name: string
  profile: 'Conservador' | 'Moderado' | 'Agressivo'
  goalYears: number
  targetMonthlyIncome: number
  monthlyIncome?: number
  savingsPercentage?: number
}

export interface AppState {
  assets: Asset[]
  transactions: Transaction[]
  alerts: Alert[]
  settings: UserSettings
}
