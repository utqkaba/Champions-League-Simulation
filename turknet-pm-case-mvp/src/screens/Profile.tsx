import Icon from '../components/Icon'
import { Card, InvoiceRightChip, StarRow } from '../components/ui'
import type { Membership } from '../types'

export type DemoActions = {
  onPay: () => void
  onLatePay: () => void
  onBirthday: () => void
  onRestriction: () => void
  onUpfront: () => void
  onReferral: () => void
  onCancel: () => void
  onReactivate: () => void
  onReset: () => void
}

export default function Profile({
  state,
  onOpenStars,
  demo,
}: {
  state: Membership
  onOpenStars: () => void
  demo: DemoActions
}) {
  const status = state.cancelled ? 'İptal edildi' : state.restricted ? 'Hizmet kısıtlı' : 'Aktif üyelik'

  return (
    <div className="space-y-4 px-4 pb-4">
      <Card className="px-4 py-4 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#faeafa] text-[#43003c]">
          <Icon name="user" className="h-7 w-7" />
        </span>
        <h2 className="mt-2.5 text-xl font-bold leading-6 text-[#43003c]">Ayşe Yılmaz</h2>
        <p className="text-xs text-zinc-500">Abone No: 12456890</p>
        <span className="mt-2 inline-block rounded-full bg-[#fdf1f9] px-3 py-1 text-xs font-semibold text-[#43003c]">
          {status}
        </span>
        {state.cancelled && (
          <div className="mt-4 rounded-2xl bg-[#fff0f0] p-3 text-xs leading-5 text-[#8b2525]">
            <p>
              Üyeliğin iptal edildi. {state.preservedStars} yıldızın 12 ay boyunca korunuyor ve "TurkNet'e geri dön"
              dediğinde bakiyene aktarılır.
            </p>
            <button onClick={demo.onReactivate} className="mt-2 font-semibold text-[#43003c] underline">
              TurkNet'e geri dön
            </button>
          </div>
        )}
      </Card>

      <button onClick={onOpenStars} className="w-full rounded-[28px] bg-[#42003a] p-5 text-left text-white">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <Icon name="star" className="h-4 w-4 fill-[#ffd447] stroke-[#ffd447]" />
            <p className="text-[13px] font-semibold text-white/70">12 Yıldız bakiyem</p>
          </div>
          <p>
            <span className="text-[26px] font-black leading-none">{state.stars}</span>
            <span className="text-sm text-white/60"> / 12</span>
          </p>
        </div>
        <StarRow stars={state.stars} tone="light" />
        {state.invoiceRights > 0 ? (
          <InvoiceRightChip count={state.invoiceRights} tone="light" info="ödeme adımında kullan" className="mt-2" />
        ) : (
          <p className="mt-2 text-xs text-white/60">Detaylar ve ödüller için dokun.</p>
        )}
      </button>

      <Card className="space-y-1">
        <div className="mb-2 flex items-center gap-2 text-[#43003c]">
          <Icon name="history" className="h-5 w-5" />
          <h2 className="text-[17px] font-bold">Demo kontrol paneli</h2>
        </div>
        <p className="mb-3 text-xs leading-5 text-zinc-500">
          Sunum için hazır senaryolar. Durum bu cihazda saklanır.
        </p>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <button onClick={demo.onPay} className="demo-button">Zamanında öde</button>
          <button onClick={demo.onLatePay} className="demo-button">Gecikmeli öde</button>
          <button onClick={demo.onBirthday} className="demo-button">Doğum günü +1</button>
          <button onClick={demo.onRestriction} className="demo-button">Kısıtlama −1</button>
          <button onClick={demo.onUpfront} disabled={state.campaign !== 'none'} className="demo-button disabled:opacity-40">
            Peşin ödeme +6
          </button>
          <button onClick={demo.onReferral} className="demo-button">Referans 🧾 +1</button>
          <button onClick={demo.onCancel} disabled={state.cancelled} className="demo-button text-[#9a3030] disabled:opacity-40">
            Üyeliği iptal et
          </button>
          <button
            onClick={demo.onReactivate}
            disabled={!state.cancelled}
            className="demo-button text-[#2f6b1f] disabled:opacity-40"
          >
            TurkNet'e geri dön
          </button>
          <button onClick={demo.onReset} className="demo-button col-span-2">Baştan başlat</button>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-2xl bg-[#faf7fa] p-3 text-xs text-[#7a4a72]">
          <Icon name="info" className="h-4 w-4 shrink-0" />
          <span>
            Dönem: {state.month}/24 · Kampanya: {state.campaign === 'upfront' ? 'Peşin ödeme' : 'Yok'}
          </span>
        </div>
      </Card>
    </div>
  )
}
