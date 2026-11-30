import type { ReactNode } from 'react'
import Icon, { type IconName } from './Icon'

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-[28px] bg-white p-5 shadow-[0_10px_30px_rgba(52,0,46,.06)] ${className}`}>
      {children}
    </section>
  )
}

export function SectionTitle({
  title,
  action,
  onAction,
}: {
  title: string
  action?: string
  onAction?: () => void
}) {
  return (
    <div className="mb-3 flex items-end justify-between gap-3 px-1">
      <h2 className="text-[19px] font-bold tracking-[-.01em] text-[#43003c]">{title}</h2>
      {action && (
        <button onClick={onAction} className="text-sm font-semibold text-[#c1007e]">
          {action}
        </button>
      )}
    </div>
  )
}

export function IconBubble({
  name,
  tone = 'pink',
  className = '',
}: {
  name: IconName
  tone?: 'pink' | 'purple' | 'white'
  className?: string
}) {
  const tones = {
    pink: 'bg-[#fdeaf7] text-[#4a0040]',
    purple: 'bg-[#4a0040] text-white',
    white: 'bg-white text-[#4a0040] border border-[#ff9ede]',
  }
  return (
    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${tones[tone]} ${className}`}>
      <Icon name={name} className="h-[22px] w-[22px]" />
    </span>
  )
}

export function ActionTile({
  icon,
  label,
  cost,
  compact = false,
  onClick,
  className = '',
}: {
  icon: IconName
  label: string
  cost?: string
  compact?: boolean
  onClick: () => void
  className?: string
}) {
  if (compact) {
    return (
      <button
        onClick={onClick}
        className={`flex min-w-[168px] items-center gap-2.5 rounded-2xl bg-white px-3 py-2.5 text-left shadow-[0_8px_22px_rgba(52,0,46,.06)] ${className}`}
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#fdeaf7] text-[#4a0040]">
          <Icon name={icon} className="h-[18px] w-[18px]" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[12px] font-semibold leading-4 text-[#43003c]">{label}</span>
          {cost && <span className="mt-0.5 block text-[11px] font-bold leading-3 text-[#a00078]">{cost}</span>}
        </span>
      </button>
    )
  }

  return (
    <button
      onClick={onClick}
      className={`flex min-w-[118px] flex-1 flex-col items-center justify-center gap-2.5 rounded-[26px] bg-white px-3 py-5 shadow-[0_8px_22px_rgba(52,0,46,.06)] ${className}`}
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fdeaf7] text-[#4a0040]">
        <Icon name={icon} className="h-6 w-6" />
      </span>
      <span className="text-center text-[13px] font-semibold leading-4 text-[#43003c]">{label}</span>
      {cost && (
        <span className="rounded-full bg-[#fdeaf7] px-2 py-0.5 text-[11px] font-bold leading-4 text-[#a00078]">
          {cost}
        </span>
      )}
    </button>
  )
}

export function TileGrid({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-flow-col grid-rows-2 auto-cols-[minmax(168px,1fr)] gap-2 overflow-x-auto pb-1">
      {children}
    </div>
  )
}

export function ListRow({
  icon,
  label,
  hint,
  onClick,
}: {
  icon: IconName
  label: string
  hint?: string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-2xl px-1 py-3 text-left active:bg-[#fdf4fa]"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fdeaf7] text-[#4a0040]">
        <Icon name={icon} className="h-5 w-5" />
      </span>
      <span className="flex-1">
        <span className="block text-[15px] font-semibold text-[#43003c]">{label}</span>
        {hint && <span className="mt-0.5 block text-xs text-zinc-500">{hint}</span>}
      </span>
      <Icon name="chevron-right" className="h-4 w-4 text-[#9b7896]" />
    </button>
  )
}

export function StarRow({ stars, tone = 'dark' }: { stars: number; tone?: 'dark' | 'light' }) {
  return (
    <div className="mt-3 grid grid-cols-12 gap-1" aria-hidden="true">
      {Array.from({ length: 12 }, (_, index) => {
        const filled = index < stars
        return (
          <Icon
            key={index}
            name="star"
            className={`h-auto w-full ${
              filled
                ? tone === 'light'
                  ? 'fill-[#ffd447] stroke-[#ffd447]'
                  : 'fill-[#d0008c] stroke-[#d0008c]'
                : tone === 'light'
                  ? 'fill-transparent stroke-white/30'
                  : 'fill-transparent stroke-[#eddaf0]'
            }`}
          />
        )
      })}
    </div>
  )
}

/** Fatura hakkını yazı yerine küçük emoji sayacı + kısa bilgi olarak gösterir. */
export function InvoiceRightChip({
  count,
  tone = 'dark',
  info = 'fatura hakkın · 1 yıl geçerli',
  className = '',
}: {
  count: number
  tone?: 'dark' | 'light'
  info?: string
  className?: string
}) {
  const surface = tone === 'light' ? 'bg-white/15 text-white' : 'bg-[#fdeaf7] text-[#a00078]'
  const note = tone === 'light' ? 'text-white/70' : 'text-[#a00078]/70'
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 ${surface} ${className}`}
      title={`${count} fatura hakkı`}
    >
      <span aria-hidden="true" className="text-[13px] leading-none">
        🧾
      </span>
      <b className="text-[13px] font-black leading-none">×{count}</b>
      <span className={`text-[10.5px] font-medium leading-none ${note}`}>{info}</span>
    </span>
  )
}

export function Badge({
  children,
  tone = 'warning',
}: {
  children: ReactNode
  tone?: 'warning' | 'success' | 'info'
}) {
  const tones = {
    warning: 'bg-[#f8442d] text-white',
    success: 'bg-[#e9f8d8] text-[#2f6b1f]',
    info: 'bg-[#fdeaf7] text-[#a00078]',
  }
  return (
    <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${tones[tone]}`}>{children}</span>
  )
}

export function Sheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" role="dialog" aria-modal="true">
      <button
        onClick={onClose}
        aria-label="Kapat"
        className="absolute inset-0 bg-[#2a0026]/45 backdrop-blur-[2px]"
      />
      <div className="sheet-panel relative w-full max-w-[430px] rounded-t-[32px] bg-white px-5 pb-8 pt-3">
        <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-[#e6dbe6]" />
        <div className="mb-4 flex items-start justify-between gap-3">
          <h2 className="text-xl font-bold text-[#43003c]">{title}</h2>
          <button
            onClick={onClose}
            aria-label="Kapat"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f6eef5] text-[#4a0040]"
          >
            <Icon name="close" className="h-4 w-4" />
          </button>
        </div>
        <div className="max-h-[65vh] overflow-y-auto">{children}</div>
      </div>
    </div>
  )
}
