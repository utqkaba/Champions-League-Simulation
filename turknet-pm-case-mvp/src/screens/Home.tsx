import Icon from '../components/Icon'
import RewardMarket from '../components/RewardMarket'
import { ActionTile, Badge, Card, InvoiceRightChip, SectionTitle, StarRow, TileGrid } from '../components/ui'
import { CAMPAIGN_AMOUNT, INVOICE_AMOUNT, dueLabel, money, periodLabel, prepaidDueLabel } from '../lib/format'
import type { Membership, Reward, RewardId } from '../types'

type HomeProps = {
  state: Membership
  rewards: Reward[]
  onOpenStars: () => void
  onOpenBills: () => void
  onPay: () => void
  onPayWithRight: () => void
  onReward: (id: RewardId) => void
  onCancel: () => void
  onReactivate: () => void
  onInfo: (title: string, body: string) => void
}

export default function Home(props: HomeProps) {
  const { state } = props
  const full = state.stars === 12
  // Peşin ödeme kampanyasında 12 aylık fatura tek seferde 749,90 TL olarak ödenmiştir.
  const prepaid = state.campaign === 'upfront' && !state.cancelled
  const payable = prepaid ? CAMPAIGN_AMOUNT : full ? 0 : INVOICE_AMOUNT
  const period = prepaid ? '12 aylık peşin ödeme' : periodLabel(state.month)
  const due = prepaid ? prepaidDueLabel(state.month) : dueLabel(state.month)

  const balanceNote = state.cancelled
    ? `${state.preservedStars} yıldızın 12 ay boyunca korunuyor.`
    : state.stars === 12
      ? 'Bakiyen dolu; faturanı 12 yıldızla ödeyebilirsin.'
      : `Ücretsiz faturana ${12 - state.stars} yıldız kaldı.`

  return (
    <div className="pb-6">
      <div className="px-4">
        <section className="relative overflow-hidden rounded-[32px] bg-[#42003a] px-6 pb-24 pt-6 text-white">
          <div className="pointer-events-none absolute -right-16 -top-14 h-56 w-56 rounded-full bg-[#8d0079] opacity-60 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-10 h-52 w-52 rounded-full bg-[#ff3fa4] opacity-25 blur-3xl" />
          <div className="relative">
            <p className="text-[11px] font-semibold uppercase tracking-[.2em] text-white/55">
              12 Yıldız Sadakat Programı
            </p>
            <div className="mt-3 flex items-end justify-between gap-4">
              <h1 className="text-[23px] font-black leading-[1.14] tracking-[-.02em]">
                12 Yıldız Biriktir,
                <br />
                <span className="bg-gradient-to-r from-[#ff5bb5] to-[#ffd447] bg-clip-text text-transparent">
                  Faturan Bizden
                </span>
              </h1>
              <p className="shrink-0 text-right leading-none">
                <span className="text-[38px] font-black">{state.stars}</span>
                <span className="text-sm text-white/50"> / 12</span>
              </p>
            </div>
            <StarRow stars={state.stars} tone="light" />
            {state.invoiceRights > 0 && !state.cancelled ? (
              <InvoiceRightChip count={state.invoiceRights} tone="light" className="mt-3" />
            ) : (
              <p className="mt-3 text-sm leading-5 text-white/70">{balanceNote}</p>
            )}
            <button
              onClick={props.onOpenStars}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#43003c]"
            >
              Yıldızlarım ve ödüller
              <Icon name="arrow-right" className="h-4 w-4" />
            </button>
          </div>
        </section>
      </div>

      <div className="relative z-10 -mt-14 px-6">
        <div className="rounded-[22px] border border-white/15 bg-[#42003a]/95 p-1 shadow-[0_18px_40px_rgba(48,0,42,.30)] backdrop-blur">
          <div className="grid grid-cols-2 divide-x divide-white/15">
            <div className="px-3 py-2.5">
              <p className="text-[11px] text-white/60">Hesabım</p>
              <p className="text-[13px] font-semibold text-white">Yalova / Merkez</p>
            </div>
            <div className="px-3 py-2.5">
              <p className="text-[11px] text-white/60">İnternet Durumu</p>
              <p className={`text-[13px] font-semibold ${state.restricted ? 'text-[#ff9a4d]' : 'text-[#a9e86a]'}`}>
                {state.cancelled
                  ? 'Abonelik İptal •'
                  : state.restricted
                    ? 'Hizmet Kısıtlı •'
                    : 'Hizmet Aktif •'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-5 px-4">
        <Card>
          <button onClick={props.onOpenBills} className="w-full text-left">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm text-zinc-500">{period}</p>
                <p className="mt-1">
                  <span className="text-[26px] font-black tracking-[-.02em] text-[#43003c]">
                    {money(payable)} TL
                  </span>
                  <span className="text-sm text-zinc-400"> / {prepaid ? '12 ay' : 'Ay'}</span>
                </p>
              </div>
              <span className="flex items-center gap-1">
                {prepaid ? (
                  <Badge tone="success">Ödendi</Badge>
                ) : full ? (
                  <Badge tone="success">Ödeme hazır</Badge>
                ) : (
                  <Badge>Ödenmedi</Badge>
                )}
                <Icon name="chevron-right" className="h-4 w-4 text-[#43003c]" />
              </span>
            </div>
          </button>
          {state.restricted && (
            <>
              <div className="my-4 h-px bg-[#f2edf1]" />
              <p className="flex items-center gap-1.5 text-sm text-zinc-500">
                Hizmet Kısıtlama:
                <b className="text-[#e63d20]">Hizmetin Kısıtlandı</b>
                <Icon name="info" className="h-4 w-4 fill-[#e63d20] stroke-white" />
              </p>
            </>
          )}
          <button
            onClick={props.onPay}
            disabled={state.cancelled || prepaid}
            className="mt-4 w-full rounded-full bg-gradient-to-r from-[#7d2a74] via-[#5c0053] to-[#3a0033] py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(66,0,58,.28)] disabled:from-[#eceaea] disabled:via-[#eceaea] disabled:to-[#eceaea] disabled:text-zinc-500 disabled:shadow-none"
          >
            {prepaid ? '12 aylık peşin ödendi' : 'Hemen Öde'}
          </button>
          {!prepaid && !state.cancelled && state.invoiceRights > 0 && (
            <button
              onClick={props.onPayWithRight}
              className="mt-2 w-full rounded-full border border-[#e6d9e4] bg-white py-2.5 text-sm font-semibold text-[#a00078]"
            >
              Fatura hakkınla öde&nbsp; 🧾 ×{state.invoiceRights}
            </button>
          )}
          <p className="mt-1.5 px-1 text-xs text-zinc-400">Son ödeme: {due}</p>
        </Card>

        <RewardMarket rewards={props.rewards} onReward={props.onReward} onOpenStars={props.onOpenStars} />

        <div>
          <SectionTitle title="Abonelik İşlemlerim" />
          <TileGrid>
            <ActionTile
              compact
              icon="snow"
              label="Hizmeti Dondur"
              cost="6 yıldız"
              onClick={() => props.onReward('freeze')}
            />
            <ActionTile
              compact
              icon="location"
              label="İnternetini Taşı"
              cost="Ücretsiz"
              onClick={() =>
                props.onInfo(
                  'İnternetini Taşı',
                  'Yeni adresine taşınırken hizmetini kesintisiz sürdür. Taşıma talebi oluşturduğunda kurulum ekibi 3 iş günü içinde seninle iletişime geçer. Taşıma için yıldız harcanmaz.',
                )
              }
            />
            {state.cancelled ? (
              <ActionTile
                compact
                icon="user"
                label="TurkNet'e geri dön"
                cost="Ücretsiz"
                onClick={props.onReactivate}
              />
            ) : (
              <ActionTile
                compact
                icon="user-x"
                label="Aboneliğini İptal Et"
                cost="Ücretsiz"
                onClick={props.onCancel}
              />
            )}
          </TileGrid>
        </div>
      </div>
    </div>
  )
}
