import Icon from '../components/Icon'
import { Badge, Card, InvoiceRightChip, SectionTitle } from '../components/ui'
import { CAMPAIGN_AMOUNT, INVOICE_AMOUNT, dueLabel, longDate, money, periodLabel, prepaidDueLabel } from '../lib/format'
import type { Invoice, Membership } from '../types'

const methodLabel: Record<Invoice['method'], string> = {
  card: 'Kredi kartı',
  stars: '12 yıldız',
  right: 'Fatura hakkı',
  late: 'Geç ödeme',
}

export default function Bills({
  state,
  onPay,
  onUseRight,
}: {
  state: Membership
  onPay: () => void
  onUseRight: () => void
}) {
  const prepaid = state.campaign === 'upfront' && !state.cancelled
  const starsFull = state.stars === 12
  const payable = prepaid ? CAMPAIGN_AMOUNT : starsFull ? 0 : INVOICE_AMOUNT
  const period = prepaid ? '12 aylık peşin ödeme' : periodLabel(state.month)
  const due = prepaid ? prepaidDueLabel(state.month) : dueLabel(state.month)
  const canUseRight = !prepaid && !state.cancelled && state.invoiceRights > 0

  return (
    <div className="space-y-4 px-4 pb-4">
      <Card>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm text-zinc-500">{period}</p>
            <p className="mt-1">
              <span className="text-[28px] font-black tracking-[-.02em] text-[#43003c]">{money(payable)} TL</span>
              <span className="text-sm text-zinc-400"> / {prepaid ? '12 ay' : 'Ay'}</span>
            </p>
          </div>
          {prepaid ? (
            <Badge tone="success">Ödendi</Badge>
          ) : starsFull ? (
            <Badge tone="success">Ödeme hazır</Badge>
          ) : (
            <Badge>Ödenmedi</Badge>
          )}
        </div>

        <div className="my-4 h-px bg-[#f2edf1]" />

        <dl className="space-y-2.5 text-sm">
          <div className="flex items-center justify-between gap-3">
            <dt className="text-zinc-500">Son ödeme tarihi</dt>
            <dd className="font-semibold text-[#43003c]">{due}</dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-zinc-500">İnternet paketi</dt>
            <dd className="font-semibold text-[#43003c]">1000 Mbps Fiber</dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-zinc-500">Yıldız bakiyen</dt>
            <dd className="font-semibold text-[#43003c]">{state.stars} / 12</dd>
          </div>
          {state.invoiceRights > 0 && (
            <div className="flex items-center justify-between gap-3">
              <dt className="text-zinc-500">Fatura hakkın</dt>
              <dd>
                <InvoiceRightChip count={state.invoiceRights} />
              </dd>
            </div>
          )}
        </dl>

        <button
          onClick={onPay}
          disabled={state.cancelled || prepaid}
          className="mt-5 w-full rounded-full bg-gradient-to-r from-[#7d2a74] via-[#5c0053] to-[#3a0033] py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(66,0,58,.28)] disabled:from-[#eceaea] disabled:via-[#eceaea] disabled:to-[#eceaea] disabled:text-zinc-500 disabled:shadow-none"
        >
          {prepaid ? '12 aylık peşin ödendi' : starsFull ? 'Yıldızla öde' : 'Hemen Öde'}
        </button>

        {canUseRight && (
          <button
            onClick={onUseRight}
            className="mt-2 w-full rounded-full border border-[#e6d9e4] bg-white py-3 text-sm font-semibold text-[#a00078]"
          >
            Fatura haklarımdan kullan&nbsp; 🧾 ×{state.invoiceRights}
          </button>
        )}

        <p className="mt-2 px-1 text-xs text-zinc-400">
          {prepaid
            ? `Yıl içindeki 12 faturan peşin ödendi. Yeni faturan ${due} tarihinde.`
            : `Son ödeme: ${due}`}
        </p>

      </Card>

      <div className="rounded-[24px] bg-[#fdf1f9] p-4">
        <p className="flex items-center gap-2 text-sm font-semibold text-[#43003c]">
          <Icon name="star" className="h-4 w-4 fill-[#d0008c] stroke-[#d0008c]" />
          {state.month <= 6 ? 'İlk 6 ay: zamanında ödemede +2 yıldız' : 'Zamanında ödemede +1 yıldız'}
        </p>
        <p className="mt-1.5 text-xs leading-5 text-[#7a4a72]">
          Gecikmeli ödeme yıldız kazandırmaz. 12 yıldız biriktirdiğinde sıradaki faturanı yıldızla ödeyebilirsin.
        </p>
      </div>

      <div>
        <SectionTitle title="Ödeme geçmişi" action={`${state.invoices.length} kayıt`} />
        {state.invoices.length === 0 ? (
          <p className="rounded-[24px] bg-white p-5 text-sm text-zinc-500">
            Henüz ödenmiş faturan yok. İlk ödemenle birlikte burada listelenir.
          </p>
        ) : (
          <ul className="max-h-[392px] space-y-2 overflow-y-auto pr-1">
            {state.invoices.map(invoice => (
              <li key={invoice.id} className="flex items-center gap-3 rounded-[22px] bg-white p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fdeaf7] text-[#43003c]">
                  <Icon name="receipt" className="h-5 w-5" />
                </span>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-[#43003c]">{invoice.period}</p>
                  <p className="text-xs text-zinc-500">
                    {longDate(invoice.paidAt)} · {methodLabel[invoice.method]}
                  </p>
                </div>
                <p className="text-sm font-bold text-[#43003c]">
                  {invoice.amount === 0 ? '0,00 TL' : `${money(invoice.amount)} TL`}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
