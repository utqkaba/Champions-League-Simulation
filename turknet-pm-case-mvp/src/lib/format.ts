/** Demo aboneliğin ilk fatura dönemi: Ekim 2026 (referans ekranlarla aynı). */
const START_YEAR = 2026
const START_MONTH_INDEX = 9

const MONTHS = [
  'Ocak',
  'Şubat',
  'Mart',
  'Nisan',
  'Mayıs',
  'Haziran',
  'Temmuz',
  'Ağustos',
  'Eylül',
  'Ekim',
  'Kasım',
  'Aralık',
]

export const INVOICE_AMOUNT = 949.9
export const CAMPAIGN_AMOUNT = 749.9
export const LIST_AMOUNT = 949.9

/** 1 tabanlı üyelik ayını (1..24) takvim ayına çevirir. */
export function periodDate(month: number): Date {
  return new Date(Date.UTC(START_YEAR, START_MONTH_INDEX + (month - 1), 1))
}

/** "Ekim / 2026" */
export function periodLabel(month: number): string {
  const date = periodDate(month)
  return `${MONTHS[date.getUTCMonth()]} / ${date.getUTCFullYear()}`
}

/** Fatura döneminin son ödeme tarihi: dönem ayının 20'si. */
export function dueLabel(month: number): string {
  const date = periodDate(month)
  const due = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 20))
  return new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(due)
}

/** Peşin ödeme kampanyasında 12 ayın tamamı ödendiği için son ödeme tarihi bir yıl sonrasıdır. */
export function prepaidDueLabel(month: number): string {
  return dueLabel(month + 12)
}

export function money(value: number): string {
  return value.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

/** "20 Ekim 2026" */
export function longDate(iso: string): string {
  return new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso))
}

/** "20 Ekim" */
export function shortDate(iso: string): string {
  return new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long' }).format(new Date(iso))
}
