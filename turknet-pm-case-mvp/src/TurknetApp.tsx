import { useEffect, useRef, useState } from 'react'
import Icon from './components/Icon'
import { Badge, Sheet } from './components/ui'
import Actions from './screens/Actions'
import Bills from './screens/Bills'
import Home from './screens/Home'
import Profile from './screens/Profile'
import StarsScreen from './screens/StarsScreen'
import {
  addBirthdayStar,
  addReferral,
  addRestriction,
  cancelMembership,
  initialMembership,
  parseMembership,
  payInvoice,
  payUpfront,
  payWithInvoiceRight,
  reactivateMembership,
  redeem,
} from './lib/loyalty'
import { CAMPAIGN_AMOUNT, INVOICE_AMOUNT, dueLabel, money, periodLabel, prepaidDueLabel } from './lib/format'
import type { Membership, Reward, RewardId } from './types'

const STORAGE_KEY = 'turknet-12-yildiz-v3'

const rewards: Reward[] = [
  {
    id: 'static-ip',
    title: 'Statik IP',
    description: '2 yıldızla sabit IP adresi: uzaktan erişim, kamera ve oyun sunucusu için.',
    starCost: 2,
    icon: 'server',
  },
  { id: 'smartyfi', title: 'Smartyfi', description: '3 yıldızla Wi‑Fi deneyimini iyileştiren Smartyfi fırsatı.', starCost: 3, icon: 'wifi' },
  { id: 'freeze', title: 'Hizmet dondurma', description: '6 yıldızla hizmetini bir ay ücretsiz dondur.', starCost: 6, icon: 'snow' },
  {
    id: 'router',
    title: 'Fiziki Router',
    description: '8 yıldızla kendi router\'ın: kablosuz kapsama alanını genişlet, cihazını senin olsun.',
    starCost: 8,
    icon: 'router',
  },
  { id: 'invoice', title: 'Ücretsiz fatura', description: '12 yıldızla sıradaki internet faturan bizden.', starCost: 12, icon: 'receipt' },
]

type TabId = 'home' | 'actions' | 'bills' | 'profile'

type SheetState =
  | { kind: 'info'; title: string; body: string }
  | { kind: 'reward'; reward: Reward }
  | { kind: 'cancel' }
  | { kind: 'notifications' }
  | { kind: 'support' }
  | { kind: 'search' }
  | null

const tabs: { id: TabId; label: string; icon: 'home' | 'grid' | 'receipt' | 'user' }[] = [
  { id: 'home', label: 'Anasayfa', icon: 'home' },
  { id: 'actions', label: 'İşlemler', icon: 'grid' },
  { id: 'bills', label: 'Faturalarım', icon: 'receipt' },
  { id: 'profile', label: 'Hesabım', icon: 'user' },
]

const screenTitles: Record<TabId, string> = {
  home: '',
  actions: 'İşlemler',
  bills: 'Faturalarım',
  profile: 'Hesabım',
}

export default function TurknetApp() {
  const [state, setState] = useState<Membership>(initialMembership)
  const [tab, setTab] = useState<TabId>('home')
  const [starsOpen, setStarsOpen] = useState(false)
  const [sheet, setSheet] = useState<SheetState>(null)
  const [notice, setNotice] = useState('')
  const [celebrating, setCelebrating] = useState<{ title: string; body: string } | null>(null)
  const [hydrated, setHydrated] = useState(false)
  const previousEarned = useRef<{ stars: number; invoiceRights: number } | null>(null)

  useEffect(() => {
    try {
      const saved = parseMembership(localStorage.getItem(STORAGE_KEY))
      if (saved) setState(saved)
    } catch {
      setNotice('Kayıtlı demo durumuna ulaşılamadı.')
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    const previous = previousEarned.current
    previousEarned.current = { stars: state.stars, invoiceRights: state.invoiceRights }
    if (!previous) return
    if (state.stars === 12 && previous.stars < 12) {
      setCelebrating({
        title: '12 yıldızı tamamladın!',
        body: 'Ücretsiz fatura hakkın hazır. Faturanı 12 yıldızla ödeyebilirsin.',
      })
      return
    }
    if (state.invoiceRights > previous.invoiceRights) {
      setCelebrating({
        title: 'Ücretsiz fatura hakkı kazandın!',
        body: `Toplam ${state.invoiceRights} ücretsiz fatura hakkın var. Sonraki faturanı yıldız harcamadan ödeyebilirsin.`,
      })
    }
  }, [hydrated, state.stars, state.invoiceRights])

  useEffect(() => {
    if (!hydrated) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [hydrated, state])

  const pay = (onTime: boolean) =>
    setState(current => payInvoice(current, onTime, { period: periodLabel(current.month), amount: INVOICE_AMOUNT }))

  const reset = () => {
    localStorage.removeItem(STORAGE_KEY)
    setState(initialMembership())
    setTab('home')
    setSheet(null)
  }

  const openInfo = (title: string, body: string) => setSheet({ kind: 'info', title, body })
  const openReward = (id: RewardId) => {
    const reward = rewards.find(item => item.id === id)
    if (reward) setSheet({ kind: 'reward', reward })
  }

  const prepaid = state.campaign === 'upfront' && !state.cancelled
  const payable = prepaid
    ? CAMPAIGN_AMOUNT
    : state.stars === 12 || state.invoiceRights > 0
      ? 0
      : INVOICE_AMOUNT

  const notifications = [
    {
      id: 'bill',
      title: `${periodLabel(state.month)} faturası`,
      body: `${money(payable)} TL · son ödeme ${prepaid ? prepaidDueLabel(state.month) : dueLabel(state.month)}`,
      icon: 'receipt' as const,
    },
    {
      id: 'support',
      title: 'Destek talebin çözüm aşamasında',
      body: 'Hızım Düşük-Modem Uygun Hızda Buluşmuyor - 20.10.2026',
      icon: 'headset' as const,
    },
    {
      id: 'stars',
      title: state.stars === 12 ? 'Ücretsiz faturan hazır' : 'Yıldız biriktirmeye devam et',
      body: `${state.stars}/12 yıldız · 12 yıldızla bir fatura bedava`,
      icon: 'star' as const,
    },
  ]

  return (
    <main className="min-h-screen bg-[#ece9ec] text-[#242024]">
      <div className="relative mx-auto min-h-screen w-full max-w-[430px] bg-[#f3f0f3] pb-32 shadow-[0_0_45px_rgba(52,0,54,.12)]">
        {tab === 'home' ? (
          <header className="sticky top-0 z-20 bg-white px-4 pb-3 pt-3">
            <div className="flex items-center gap-3">
              <span className="text-[40px] font-black leading-none tracking-[-3px] text-[#5a0050]" aria-label="TurkNet">
                t
              </span>
              <button
                onClick={() => setSheet({ kind: 'search' })}
                className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-[#e7dfe7] px-4 py-2.5 text-left"
              >
                <Icon name="search" className="h-4 w-4 shrink-0 text-[#43003c]" />
                <span className="truncate text-[13px] text-zinc-500">Fiyatımı Nasıl Sabitlerim?</span>
              </button>
              <button
                onClick={() => setSheet({ kind: 'notifications' })}
                aria-label="Bildirimler"
                className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#43003c]"
              >
                <Icon name="bell" className="h-6 w-6" />
                <span className="absolute -right-0.5 top-0 rounded-full bg-[#f4009b] px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
                  {notifications.length}
                </span>
              </button>
            </div>
          </header>
        ) : (
          <header className="flex items-center justify-between px-5 pb-1 pt-5">
            <h1 className="text-[24px] font-bold tracking-[-.02em] text-[#43003c]">{screenTitles[tab]}</h1>
            <button
              onClick={() => setSheet({ kind: 'notifications' })}
              aria-label="Bildirimler"
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#43003c]"
            >
              <Icon name="bell" className="h-5 w-5" />
              <span className="absolute -right-0.5 top-0 rounded-full bg-[#f4009b] px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
                {notifications.length}
              </span>
            </button>
          </header>
        )}

        {notice && <p className="mx-4 mt-3 rounded-2xl bg-white p-3 text-sm text-[#43003c]">{notice}</p>}

        {state.cancelled && tab === 'home' && (
          <div className="mx-4 mt-3 flex gap-3 rounded-2xl bg-[#fff0f0] p-4 text-sm text-[#8b2525]">
            <Icon name="alert" className="h-5 w-5 shrink-0" />
            <p>Üyeliğin iptal edildi. {state.preservedStars} yıldızın 12 ay boyunca korunuyor.</p>
          </div>
        )}

        <div className={tab === 'home' ? 'pt-4' : 'pt-2'}>
          {tab === 'home' && (
            <Home
              state={state}
              rewards={rewards}
              onOpenStars={() => setStarsOpen(true)}
              onOpenBills={() => setTab('bills')}
              onPay={() => pay(true)}
              onPayWithRight={() => setState(current => payWithInvoiceRight(current, { period: periodLabel(current.month), amount: INVOICE_AMOUNT }))}
              onReward={openReward}
              onCancel={() => setSheet({ kind: 'cancel' })}
              onReactivate={() => {
                setState(current => reactivateMembership(current))
                setNotice('TurkNet\'e tekrar hoş geldin! Korunan yıldızların bakiyene eklendi.')
              }}
              onInfo={openInfo}
            />
          )}
          {tab === 'actions' && (
            <Actions
              state={state}
              rewards={rewards}
              onOpenStars={() => setStarsOpen(true)}
              onReward={openReward}
              onReferral={() => setState(current => addReferral(current))}
              onCancel={() => setSheet({ kind: 'cancel' })}
              onInfo={openInfo}
            />
          )}
          {tab === 'bills' && (
            <Bills
              state={state}
              onPay={() => pay(true)}
              onUseRight={() =>
                setState(current =>
                  payWithInvoiceRight(current, { period: periodLabel(current.month), amount: INVOICE_AMOUNT }),
                )
              }
            />
          )}
          {tab === 'profile' && (
            <Profile
              state={state}
              onOpenStars={() => setStarsOpen(true)}
              demo={{
                onPay: () => pay(true),
                onLatePay: () => pay(false),
                onBirthday: () => setState(current => addBirthdayStar(current)),
                onRestriction: () => setState(current => addRestriction(current)),
                onUpfront: () => setState(current => payUpfront(current)),
                onReferral: () => setState(current => addReferral(current)),
                onCancel: () => setState(current => cancelMembership(current)),
                onReactivate: () => {
                  setState(current => reactivateMembership(current))
                  setNotice('TurkNet\'e tekrar hoş geldin! Korunan yıldızların bakiyene eklendi.')
                },
                onReset: reset,
              }}
            />
          )}
        </div>

        <nav className="fixed bottom-0 left-1/2 z-30 w-full max-w-[430px] -translate-x-1/2 px-3 pb-3">
          <div className="relative grid grid-cols-5 items-end rounded-[26px] bg-white/95 px-1 pb-2 pt-3 shadow-[0_-6px_30px_rgba(42,0,39,.12)] backdrop-blur">
            {tabs.slice(0, 2).map(item => (
              <NavButton key={item.id} item={item} active={tab === item.id} onClick={() => setTab(item.id)} />
            ))}
            <div className="flex items-end justify-center">
              <button
                onClick={() => setSheet({ kind: 'support' })}
                aria-label="Destek"
                className="-mt-9 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-b from-[#7c2673] via-[#5a0052] to-[#3c0035] text-white shadow-[0_12px_26px_rgba(66,0,58,.42)] ring-4 ring-white"
              >
                <Icon name="chat" className="h-7 w-7" />
              </button>
            </div>
            {tabs.slice(2).map(item => (
              <NavButton key={item.id} item={item} active={tab === item.id} onClick={() => setTab(item.id)} />
            ))}
          </div>
        </nav>

        {starsOpen && (
          <StarsScreen
            state={state}
            rewards={rewards}
            onClose={() => setStarsOpen(false)}
            onRedeem={reward => setState(current => redeem(current, reward.starCost, reward.title))}
          />
        )}

        <Sheet open={sheet?.kind === 'reward'} onClose={() => setSheet(null)} title={sheet?.kind === 'reward' ? sheet.reward.title : ''}>
          {sheet?.kind === 'reward' && (
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fdeaf7] text-[#43003c]">
                  <Icon name={sheet.reward.icon} className="h-7 w-7" />
                </span>
                <p className="flex-1 text-sm leading-6 text-zinc-600">{sheet.reward.description}</p>
              </div>
              <div className="my-5 flex items-center justify-between rounded-2xl bg-[#faf6fa] p-4">
                <span className="text-sm text-zinc-500">Gereken bakiye</span>
                <b className="text-[#a00078]">★ {sheet.reward.starCost} yıldız</b>
              </div>
              <button
                disabled={state.stars < sheet.reward.starCost || state.cancelled}
                onClick={() => {
                  const reward = sheet.reward
                  setState(current => redeem(current, reward.starCost, reward.title))
                  setSheet(null)
                }}
                className="w-full rounded-full bg-[#42003a] py-3.5 font-semibold text-white disabled:bg-zinc-300"
              >
                {state.stars >= sheet.reward.starCost
                  ? `${sheet.reward.starCost} yıldız kullan`
                  : `${sheet.reward.starCost - state.stars} yıldız daha gerekli`}
              </button>
            </div>
          )}
        </Sheet>

        <Sheet open={sheet?.kind === 'info'} onClose={() => setSheet(null)} title={sheet?.kind === 'info' ? sheet.title : ''}>
          {sheet?.kind === 'info' && <p className="pb-2 text-sm leading-6 text-zinc-600">{sheet.body}</p>}
        </Sheet>

        <Sheet open={sheet?.kind === 'cancel'} onClose={() => setSheet(null)} title="Aboneliğini iptal et">
          <div className="text-sm leading-6 text-zinc-600">
            <p>
              Üyeliğini iptal edersen mevcut yıldızlarının yarısı ({Math.ceil(state.stars / 2)}) 12 ay boyunca korunur,
              kalanı silinir.
            </p>
            <p className="mt-2 rounded-2xl bg-[#fff6f4] p-3 text-[#9a3030]">
              Sunum sırasında iptal sonrası akışı görmek için kullan. Hesabım ekranından baştan başlatabilirsin.
            </p>
          </div>
          <button
            onClick={() => {
              setState(current => cancelMembership(current))
              setSheet(null)
            }}
            disabled={state.cancelled}
            className="mt-5 w-full rounded-full bg-[#9a3030] py-3.5 font-semibold text-white disabled:bg-zinc-300"
          >
            {state.cancelled ? 'Üyelik zaten iptal edildi' : 'Üyeliği iptal et'}
          </button>
        </Sheet>

        <Sheet open={sheet?.kind === 'notifications'} onClose={() => setSheet(null)} title="Bildirimler">
          <ul className="space-y-2 pb-1">
            {notifications.map(item => (
              <li key={item.id} className="flex items-start gap-3 rounded-2xl bg-[#faf8fa] p-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#fdeaf7] text-[#43003c]">
                  <Icon name={item.icon} className="h-4 w-4" />
                </span>
                <div>
                  <b className="block text-sm text-[#43003c]">{item.title}</b>
                  <p className="mt-0.5 text-xs leading-4 text-zinc-500">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Sheet>

        <Sheet open={sheet?.kind === 'support'} onClose={() => setSheet(null)} title="Size nasıl yardımcı olabiliriz?">
          <p className="text-sm leading-6 text-zinc-600">
            Merhaba Ayşe, TurkNet asistanı burada. Fatura, hız ve abonelik işlemlerin için hızlı yanıt alabilirsin.
          </p>
          <div className="mt-4 space-y-2">
            <button onClick={() => openInfo('Fatura yardımı', 'Faturanla ilgili itiraz veya ödeme planı talebini destek ekibine iletebilirsin.')} className="demo-button w-full text-left">
              Faturam hakkında yardım
            </button>
            <button onClick={() => openInfo('Hız sorunu', 'Hız düşüklüğü için modemi yeniden başlatıp hız testini tekrar çalıştırabilirsin. Sorun sürerse kayıt otomatik açılır.')} className="demo-button w-full text-left">
              Hızım düşük
            </button>
            <button onClick={() => openInfo('Canlı destek', 'Şu an tahmini bekleme süresi 2 dakika. NetUzman ekibi mesai saatleri içinde bağlanıyor.')} className="demo-button w-full text-left">
              Canlı desteğe bağlan
            </button>
          </div>
        </Sheet>

        <Sheet open={sheet?.kind === 'search'} onClose={() => setSheet(null)} title="Ne aramıştın?">
          <div className="space-y-2">
            {['Fiyatımı nasıl sabitlerim?', '12 Yıldız nasıl çalışır?', 'Fatura ödeme', 'Hız testi'].map(term => (
              <button
                key={term}
                onClick={() => openInfo(term, 'Bu ekran sunum MVP\'sinde arama sonucu göstermez; akışın nasıl görüneceğini göstermek için kısayol olarak çalışır.')}
                className="flex w-full items-center gap-3 rounded-2xl bg-[#faf8fa] p-3 text-left text-sm font-medium text-[#43003c]"
              >
                <Icon name="search" className="h-4 w-4 text-[#9b7896]" />
                {term}
              </button>
            ))}
          </div>
        </Sheet>

        <div className="pointer-events-none fixed bottom-24 left-1/2 z-10 -translate-x-1/2">
          {state.campaign === 'upfront' && (
            <Badge tone="info">Peşin ödeme kampanyası aktif</Badge>
          )}
        </div>

        {celebrating && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center px-6" role="alertdialog" aria-modal="true">
            <button
              onClick={() => setCelebrating(null)}
              aria-label="Kapat"
              className="absolute inset-0 bg-[#2a0026]/50 backdrop-blur-[2px]"
            />
            <div className="sheet-panel relative w-full max-w-[330px] overflow-hidden rounded-[30px] bg-[#42003a] p-6 text-center text-white">
              <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#ff3fa4] opacity-35 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-14 -left-10 h-36 w-36 rounded-full bg-[#ffd447] opacity-20 blur-3xl" />
              <div className="relative">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/15">
                  <Icon name="sparkles" className="h-8 w-8 text-[#ffd447]" />
                </span>
                <p className="mt-3 text-[11px] font-bold uppercase tracking-[.2em] text-white/55">Tebrikler</p>
                <h2 className="mt-1 text-xl font-black leading-6">{celebrating.title}</h2>
                <p className="mt-2 text-sm leading-5 text-white/75">{celebrating.body}</p>
                <button
                  onClick={() => {
                    setCelebrating(null)
                    setStarsOpen(true)
                  }}
                  className="mt-5 w-full rounded-full bg-white py-3 text-sm font-bold text-[#43003c]"
                >
                  Yıldızlarımı gör
                </button>
                <button
                  onClick={() => setCelebrating(null)}
                  className="mt-1 w-full py-2 text-xs font-semibold text-white/60"
                >
                  Kapat
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

function NavButton({
  item,
  active,
  onClick,
}: {
  item: { id: TabId; label: string; icon: 'home' | 'grid' | 'receipt' | 'user' }
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      aria-current={active}
      className={`flex min-h-12 flex-col items-center gap-1 pb-1 text-[11px] font-medium ${
        active ? 'text-[#43003c]' : 'text-zinc-500'
      }`}
    >
      <Icon name={item.icon} className="h-[22px] w-[22px]" />
      <span>{item.label}</span>
      <i className={`h-1 w-7 rounded-full ${active ? 'bg-[#ff8bdc]' : 'bg-transparent'}`} />
    </button>
  )
}
