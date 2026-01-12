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
}

export interface UserSettings {
  name: string
  profile: 'Conservador' | 'Moderado' | 'Agressivo'
  goalYears: number
  targetMonthlyIncome: number
}

export interface AppState {
  assets: Asset[]
  transactions: Transaction[]
  settings: UserSettings
}
