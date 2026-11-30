import { useRef, useState } from 'react'
import { ActionTile, SectionTitle } from './ui'
import type { Reward, RewardId } from '../types'

const PAGE_SIZE = 4

export default function RewardMarket({
  rewards,
  onReward,
  onOpenStars,
}: {
  rewards: Reward[]
  onReward: (id: RewardId) => void
  onOpenStars: () => void
}) {
  const pages = Math.max(1, Math.ceil(rewards.length / PAGE_SIZE))
  const [page, setPage] = useState(0)
  const track = useRef<HTMLDivElement>(null)

  const goTo = (index: number) => {
    const element = track.current
    if (!element) return
    element.scrollTo({ left: index * element.clientWidth, behavior: 'smooth' })
    setPage(index)
  }

  return (
    <div>
      <SectionTitle title="TurkNet Market" action="Tüm ödüller" onAction={onOpenStars} />
      <div
        ref={track}
        onScroll={event => {
          const element = event.currentTarget
          if (element.clientWidth === 0) return
          setPage(Math.round(element.scrollLeft / element.clientWidth))
        }}
        className="flex snap-x snap-mandatory overflow-x-auto"
      >
        {Array.from({ length: pages }, (_, index) => (
          <div
            key={index}
            className="grid w-full shrink-0 snap-start grid-flow-col grid-rows-2 auto-cols-[minmax(160px,1fr)] gap-2 pb-1"
          >
            {rewards.slice(index * PAGE_SIZE, (index + 1) * PAGE_SIZE).map(reward => (
              <ActionTile
                key={reward.id}
                compact
                icon={reward.icon}
                label={reward.title}
                cost={`${reward.starCost} yıldız`}
                onClick={() => onReward(reward.id)}
              />
            ))}
          </div>
        ))}
      </div>
      {pages > 1 && (
        <div className="mt-2 flex items-center justify-center gap-1.5">
          {Array.from({ length: pages }, (_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              aria-label={`${index + 1}. sayfa`}
              aria-current={page === index}
              className={`h-1.5 rounded-full transition-all ${
                page === index ? 'w-5 bg-[#a00078]' : 'w-1.5 bg-[#e0d3df]'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
