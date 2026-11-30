export type TransactionKind =
  | 'payment'
  | 'late-payment'
  | 'restriction'
  | 'birthday'
  | 'upfront'
  | 'referral'
  | 'redemption'
  | 'cycle-reset'
  | 'right-expiry'
  | 'cancellation'
  | 'reactivation'

export type Transaction = {
  id: string
  title: string
  detail: string
  stars: number
  kind: TransactionKind
  occurredAt: string
}

export type RewardId = 'static-ip' | 'smartyfi' | 'freeze' | 'router' | 'invoice'

export type Reward = {
  id: RewardId
  title: string
  description: string
  starCost: number
  icon: 'server' | 'wifi' | 'snow' | 'router' | 'receipt'
}

export type InvoiceMethod = 'card' | 'stars' | 'right' | 'late'

export type Invoice = {
  id: string
  period: string
  amount: number
  paidAt: string
  method: InvoiceMethod
}

export type Membership = {
  month: number
  stars: number
  /** Stacklenen, kullanılabilir fatura hakkı adedi. */
  invoiceRights: number
  /** 12'yi aşan ve fatura hakkına dönüşmeyi bekleyen yıldızlar. */
  overflowStars: number
  /** Fatura haklarının sıfırlanacağı dönem (kazanımdan 12 ay sonra). */
  rightsExpireMonth: number | null
  restricted: boolean
  cancelled: boolean
  preservedStars: number
  campaign: 'none' | 'new-customer' | 'upfront'
  referrals: number
  transactions: Transaction[]
  invoices: Invoice[]
}
