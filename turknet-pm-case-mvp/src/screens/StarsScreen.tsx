import { useState } from 'react'
import Icon from '../components/Icon'
import { IconBubble, InvoiceRightChip, Sheet, StarRow } from '../components/ui'
import { periodLabel, shortDate } from '../lib/format'
import type { Membership, Reward } from '../types'

export default function StarsScreen({
  state,
  rewards,
  onClose,
  onRedeem,
}: {
  state: Membership
  rewards: Reward[]
  onClose: () => void
  onRedeem: (reward: Reward) => void
}) {
  const [selected, setSelected] = useState<Reward | null>(null)
  const rule = state.month <= 6 ? 'İlk 6 ay: zamanında ödemede +2 yıldız' : 'Zamanında ödemede +1 yıldız'

  return (
    <div className="fixed inset-0 z-40 overflow-y-auto bg-[#f3f0f3]">
      <div className="mx-auto min-h-screen w-full max-w-[430px] pb-10">
        <header className="sticky top-0 z-10 flex items-center gap-3 bg-white/90 px-4 py-3 backdrop-blur">
          <button
            onClick={onClose}
            aria-label="Geri"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f6eef5] text-[#43003c]"
          >
            <Icon name="chevron-left" className="h-5 w-5" />
          </button>
          <h1 className="text-[17px] font-bold text-[#43003c]">Yıldızlarım</h1>
        </header>

        <div className="space-y-4 px-4 pt-4">
          <section className="relative overflow-hidden rounded-[28px] bg-[#42003a] p-6 text-white">
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#ff3fa4] opacity-30 blur-3xl" />
            <p className="text-sm text-white/60">Toplam bakiyen</p>
            <div className="mt-1 flex items-center gap-3">
              <Icon name="star" className="h-10 w-10 fill-[#ffd447] stroke-[#ffd447]" />
              <span className="text-5xl font-black leading-none">{state.stars}</span>
              <span className="text-sm text-white/50">/ 12</span>
            </div>
            <StarRow stars={state.stars} tone="light" />
            <p className="mt-3 text-sm leading-5 text-white/75">
              {rule}. 12 yıldızı aşan kazanımlar fatura hakkına dönüşür.
            </p>
            {state.invoiceRights > 0 && (
              <InvoiceRightChip
                count={state.invoiceRights}
                tone="light"
                info={
                  state.rightsExpireMonth !== null
                    ? `${periodLabel(state.rightsExpireMonth)} sonuna kadar`
                    : 'ödeme adımında kullan'
                }
                className="mt-2"
              />
            )}
            {state.overflowStars > 0 && (
              <p className="mt-2 text-xs text-white/60">
                {state.overflowStars}/12 yıldız birikti; tamamlandığında 1 fatura hakkına dönüşecek.
              </p>
            )}
          </section>

          <div>
            <div className="mb-2 flex items-end justify-between px-1">
              <h2 className="text-[19px] font-bold text-[#43003c]">TurkNet Market</h2>
              <span className="text-xs text-zinc-500">Yıldızla kullan</span>
            </div>
            <div className="space-y-3">
              {rewards.map(reward => (
                <button
                  key={reward.id}
                  onClick={() => setSelected(reward)}
                  className="flex w-full items-center gap-3 rounded-[24px] bg-white p-4 text-left shadow-[0_8px_22px_rgba(52,0,46,.05)]"
                >
                  <IconBubble name={reward.icon} className="h-12 w-12 rounded-2xl" />
                  <span className="flex-1">
                    <b className="block text-[15px] text-[#43003c]">{reward.title}</b>
                    <small className="mt-0.5 block text-xs leading-4 text-zinc-500">{reward.description}</small>
                  </span>
                  <span className="rounded-full bg-[#fdeaf7] px-3 py-1.5 text-xs font-bold text-[#a00078]">
                    {reward.starCost} ★
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-end justify-between px-1">
              <h2 className="text-[19px] font-bold text-[#43003c]">Yıldız hareketleri</h2>
              <span className="text-xs text-zinc-500">{state.transactions.length} işlem</span>
            </div>
            {state.transactions.length === 0 ? (
              <p className="rounded-[24px] bg-white p-5 text-sm text-zinc-500">
                İlk zamanında faturanda 2 yıldız kazanırsın.
              </p>
            ) : (
              <div className="max-h-[320px] space-y-2 overflow-y-auto rounded-[24px] bg-white p-2">
                {state.transactions.map(item => (
                  <article key={item.id} className="flex items-center gap-3 rounded-2xl bg-[#faf8fa] p-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#fdeaf7] text-[#43003c]">
                      <Icon name={item.stars < 0 ? 'history' : 'star'} className="h-4 w-4" />
                    </span>
                    <div className="flex-1">
                      <b className="text-sm text-[#43003c]">{item.title}</b>
                      <p className="text-xs leading-4 text-zinc-500">
                        {item.detail} · {shortDate(item.occurredAt)}
                      </p>
                    </div>
                    <strong className={`text-sm ${item.stars > 0 ? 'text-[#a00078]' : 'text-zinc-500'}`}>
                      {item.stars > 0 ? '+' : ''}
                      {item.stars}
                    </strong>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Sheet open={selected !== null} onClose={() => setSelected(null)} title={selected?.title ?? ''}>
        {selected && (
          <div>
            <div className="flex items-center gap-3">
              <IconBubble name={selected.icon} className="h-14 w-14 rounded-2xl" />
              <p className="flex-1 text-sm leading-6 text-zinc-600">{selected.description}</p>
            </div>
            <div className="my-5 flex items-center justify-between rounded-2xl bg-[#faf6fa] p-4">
              <span className="text-sm text-zinc-500">Gereken bakiye</span>
              <b className="text-[#a00078]">★ {selected.starCost} yıldız</b>
            </div>
            <button
              disabled={state.stars < selected.starCost || state.cancelled}
              onClick={() => {
                onRedeem(selected)
                setSelected(null)
              }}
              className="w-full rounded-full bg-[#42003a] py-3.5 font-semibold text-white disabled:bg-zinc-300"
            >
              {state.stars >= selected.starCost
                ? `${selected.starCost} yıldız kullan`
                : `${selected.starCost - state.stars} yıldız daha gerekli`}
            </button>
          </div>
        )}
      </Sheet>
    </div>
  )
}
