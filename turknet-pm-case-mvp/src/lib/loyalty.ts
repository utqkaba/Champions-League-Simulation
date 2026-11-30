import type { Invoice, InvoiceMethod, Membership, Transaction, TransactionKind } from '../types'

export const MAX_STARS = 12
export const MEMBERSHIP_CYCLE_MONTHS = 24
/** Stacklenen fatura hakkının geçerlilik süresi (ay). */
export const INVOICE_RIGHT_MONTHS = 12

function transaction(title: string, detail: string, stars: number, kind: TransactionKind): Transaction {
  return { id: crypto.randomUUID(), title, detail, stars, kind, occurredAt: new Date().toISOString() }
}

/**
 * Yıldız ekler/çıkarır. Bakiye 12'yi geçecek olursa taşan yıldızlar birikerek
 * her 12 yıldızda 1 fatura hakkına dönüşür; böylece kazanım boşa gitmez.
 */
function add(state: Membership, title: string, detail: string, delta: number, kind: TransactionKind): Membership {
  const rawStars = state.stars + delta
  const stars = Math.max(0, Math.min(MAX_STARS, rawStars))
  const overflow = Math.max(0, rawStars - MAX_STARS)

  let overflowStars = state.overflowStars + overflow
  const earnedRights = Math.floor(overflowStars / MAX_STARS)
  overflowStars -= earnedRights * MAX_STARS

  const rightsExpireMonth =
    earnedRights > 0 && state.rightsExpireMonth === null ? state.month + INVOICE_RIGHT_MONTHS : state.rightsExpireMonth

  const suffix = earnedRights > 0 ? ` · taşan yıldızlar ${earnedRights} fatura hakkına dönüştü` : ''

  return {
    ...state,
    stars,
    invoiceRights: state.invoiceRights + earnedRights,
    overflowStars,
    rightsExpireMonth,
    transactions: [transaction(title, `${detail}${suffix}`, stars - state.stars, kind), ...state.transactions],
  }
}

function grantRights(state: Membership, count: number): Membership {
  if (count <= 0) return state
  return {
    ...state,
    invoiceRights: state.invoiceRights + count,
    rightsExpireMonth: state.rightsExpireMonth ?? state.month + INVOICE_RIGHT_MONTHS,
  }
}

function invoice(period: string, amount: number, method: InvoiceMethod): Invoice {
  return { id: crypto.randomUUID(), period, amount, paidAt: new Date().toISOString(), method }
}

function withInvoice(state: Membership, period: string, amount: number, method: InvoiceMethod): Membership {
  // Fatura ödendiği anda hizmet kısıtlaması kalkar.
  return { ...state, restricted: false, invoices: [invoice(period, amount, method), ...state.invoices] }
}

export function payInvoice(
  state: Membership,
  onTime: boolean,
  meta?: { period: string; amount: number },
): Membership {
  if (state.cancelled) return state
  // Peşin ödeme kampanyasında yılın tüm faturaları ödendiği için aylık ödeme alınmaz.
  if (state.campaign === 'upfront') return state

  const period = meta?.period ?? `${state.month}. ay`
  const amount = meta?.amount ?? 0

  if (onTime && state.stars === MAX_STARS) {
    const used = add(state, `${period} faturası`, '12 yıldızla ücretsiz fatura kullanıldı · internet bedeli 0 TL', -MAX_STARS, 'redemption')
    return advanceMonth(withInvoice(used, period, 0, 'stars'))
  }

  const earned = onTime ? (state.month <= 6 ? 2 : 1) : 0
  const result = add(
    state,
    `${period} faturası`,
    onTime ? `${earned} yıldız kazanıldı` : 'Gecikmeli ödeme · yıldız kazanımı yok',
    earned,
    onTime ? 'payment' : 'late-payment',
  )
  return advanceMonth(withInvoice(result, period, amount, onTime ? 'card' : 'late'))
}

/** Abone, stacklediği fatura hakkını seçerek faturayı ücretsiz kapatır. */
export function payWithInvoiceRight(state: Membership, meta?: { period: string; amount: number }): Membership {
  if (state.cancelled || state.invoiceRights <= 0) return state
  if (state.campaign === 'upfront') return state

  const period = meta?.period ?? `${state.month}. ay`
  const result = add(
    { ...state, invoiceRights: state.invoiceRights - 1 },
    `${period} faturası`,
    'Stacklenen fatura hakkı kullanıldı · internet bedeli 0 TL',
    0,
    'redemption',
  )
  return advanceMonth(withInvoice(result, period, 0, 'right'))
}

export function addBirthdayStar(state: Membership): Membership {
  return add(state, 'Doğum günü hediyesi', 'TurkNet doğum günü yıldızı', 1, 'birthday')
}

export function addRestriction(state: Membership): Membership {
  if (state.cancelled) return state
  return {
    ...add(state, 'Hizmet kısıtlaması', 'Hizmet kısıtlaması nedeniyle 1 yıldız düşüldü', -1, 'restriction'),
    restricted: true,
  }
}

export function payUpfront(state: Membership): Membership {
  if (state.cancelled || state.campaign !== 'none') return state
  return {
    ...add(state, 'Peşin ödeme', 'Kampanya kapsamında +6 yıldız', 6, 'upfront'),
    campaign: 'upfront',
  }
}

export function addReferral(state: Membership): Membership {
  if (state.cancelled) return state
  // Referans ödülü doğrudan 1 fatura hakkı olarak yazılır. 12 yıldız bakiyeye
  // eklenip 12'de kapaklandığı için mevcut yıldızlar siliniyordu.
  const granted = grantRights(state, 1)
  return {
    ...granted,
    referrals: granted.referrals + 1,
    transactions: [
      transaction(
        'Başarılı referans',
        'Referans ödülü doğrudan 1 ücretsiz fatura hakkı olarak eklendi · yıldız bakiyen korunur',
        0,
        'referral',
      ),
      ...granted.transactions,
    ],
  }
}

export function redeem(state: Membership, cost: number, title: string): Membership {
  if (state.cancelled || state.stars < cost) return state
  return add(state, title, `${cost} yıldız kullanıldı`, -cost, 'redemption')
}

export function cancelMembership(state: Membership): Membership {
  if (state.cancelled) return state
  const preservedStars = Math.ceil(state.stars / 2)
  return {
    ...state,
    stars: 0,
    cancelled: true,
    preservedStars,
    transactions: [
      transaction('Standart üyelik iptali', `${preservedStars} yıldız 12 ay boyunca korunacak`, -state.stars, 'cancellation'),
      ...state.transactions,
    ],
  }
}

export function reactivateMembership(state: Membership): Membership {
  if (!state.cancelled) return state
  const restored = Math.min(MAX_STARS, state.preservedStars)
  return {
    ...state,
    stars: restored,
    cancelled: false,
    preservedStars: 0,
    restricted: false,
    transactions: [
      transaction("TurkNet'e geri dönüş", `${restored} korunan yıldız bakiyene aktarıldı`, restored, 'reactivation'),
      ...state.transactions,
    ],
  }
}

/** Kazanım tarihinden 1 yıl sonra fatura hakları sıfırlanır. */
function withExpiredRights(state: Membership, month: number): Membership {
  if (state.rightsExpireMonth === null || month <= state.rightsExpireMonth) return state
  if (state.invoiceRights === 0) return { ...state, rightsExpireMonth: null }
  return {
    ...state,
    invoiceRights: 0,
    rightsExpireMonth: null,
    transactions: [
      transaction('Fatura hakları süresi doldu', 'Kazanılan fatura hakları 1 yıl sonunda sıfırlandı', 0, 'right-expiry'),
      ...state.transactions,
    ],
  }
}

export function advanceMonth(state: Membership): Membership {
  const nextMonth = state.month + 1

  if (nextMonth > MEMBERSHIP_CYCLE_MONTHS) {
    if (!state.cancelled) {
      // Aktif üyelikte 24 ay döngüsü uygulanmaz: yıldızlar korunur, dönem 24'te sabitlenir.
      return { ...state, month: MEMBERSHIP_CYCLE_MONTHS }
    }
    return {
      ...state,
      month: 1,
      stars: 0,
      campaign: 'none',
      transactions: [
        transaction('Üyelik dönemi yenilendi', '2 yıllık dönem tamamlandı; yıldız bakiyesi sıfırlandı', -state.stars, 'cycle-reset'),
        ...state.transactions,
      ],
    }
  }

  const aged = withExpiredRights(state, nextMonth)
  return { ...aged, month: nextMonth }
}

export function initialMembership(): Membership {
  return {
    month: 1,
    stars: 0,
    invoiceRights: 0,
    overflowStars: 0,
    rightsExpireMonth: null,
    restricted: false,
    cancelled: false,
    preservedStars: 0,
    campaign: 'none',
    referrals: 0,
    transactions: [],
    invoices: [],
  }
}

/** localStorage'dan gelen kirli/eski kaydı güvenle üyeliğe çevirir. */
export function parseMembership(raw: string | null): Membership | null {
  if (!raw) return null
  try {
    const value = JSON.parse(raw) as Partial<Membership> | null
    if (!value || typeof value !== 'object') return null
    if (typeof value.month !== 'number' || typeof value.stars !== 'number') return null
    return {
      ...initialMembership(),
      ...value,
      transactions: Array.isArray(value.transactions) ? value.transactions : [],
      invoices: Array.isArray(value.invoices) ? value.invoices : [],
      referrals: typeof value.referrals === 'number' ? value.referrals : 0,
      overflowStars: typeof value.overflowStars === 'number' ? value.overflowStars : 0,
      rightsExpireMonth: typeof value.rightsExpireMonth === 'number' ? value.rightsExpireMonth : null,
    }
  } catch {
    return null
  }
}
