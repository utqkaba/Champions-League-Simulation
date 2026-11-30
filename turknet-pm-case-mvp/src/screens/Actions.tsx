import Icon from '../components/Icon'
import RewardMarket from '../components/RewardMarket'
import { ActionTile, Card, InvoiceRightChip, ListRow, SectionTitle, StarRow, TileGrid } from '../components/ui'
import type { Membership, Reward, RewardId } from '../types'

export default function Actions({
  state,
  rewards,
  onOpenStars,
  onReward,
  onReferral,
  onCancel,
  onInfo,
}: {
  state: Membership
  rewards: Reward[]
  onOpenStars: () => void
  onReward: (id: RewardId) => void
  onReferral: () => void
  onCancel: () => void
  onInfo: (title: string, body: string) => void
}) {
  return (
    <div className="space-y-4 px-4 pb-4">
      <button onClick={onOpenStars} className="w-full rounded-[28px] bg-[#42003a] p-5 text-left text-white">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[.18em] text-white/55">12 Yıldız</p>
            <p className="mt-1 text-[17px] font-bold">Yıldızlarım ve ödüller</p>
          </div>
          <p className="text-right">
            <span className="text-[30px] font-black leading-none">{state.stars}</span>
            <span className="text-sm text-white/60"> / 12</span>
          </p>
        </div>
        <StarRow stars={state.stars} tone="light" />
        <p className="mt-3 text-sm text-white/70">
          {state.stars === 12 ? 'Faturanı yıldızla ödeyebilirsin.' : `Ücretsiz faturaya ${12 - state.stars} yıldız kaldı.`}
        </p>
        {state.invoiceRights > 0 && (
          <InvoiceRightChip count={state.invoiceRights} tone="light" info="ödeme adımında kullan" className="mt-2" />
        )}
      </button>

      <RewardMarket rewards={rewards} onReward={onReward} onOpenStars={onOpenStars} />

      <div>
        <SectionTitle title="Abonelik İşlemlerim" />
        <TileGrid>
          <ActionTile
            compact
            icon="snow"
            label="Hizmeti Dondur"
            cost="6 yıldız"
            onClick={() => onReward('freeze')}
          />
          <ActionTile
            compact
            icon="location"
            label="İnternetini Taşı"
            cost="Ücretsiz"
            onClick={() =>
              onInfo(
                'İnternetini Taşı',
                'Yeni adresine taşınırken hizmetini kesintisiz sürdür. Taşıma talebi oluşturduğunda kurulum ekibi 3 iş günü içinde seninle iletişime geçer. Taşıma için yıldız harcanmaz.',
              )
            }
          />
          <ActionTile
            compact
            icon="user-x"
            label="Aboneliğini İptal Et"
            cost="Ücretsiz"
            onClick={onCancel}
          />
        </TileGrid>
      </div>

      <div>
        <SectionTitle title="İnternet İşlemlerim" />
        <TileGrid>
          <ActionTile
            compact
            icon="gauge"
            label="Hız Testi"
            cost="Ücretsiz"
            onClick={() =>
              onInfo('Hız Testi', 'Hattın şu an 74,8 Mbps indirme / 15,2 Mbps yükleme hızında. Ölçüm TurkNet hız testi sunucusuyla yapıldı.')
            }
          />
          <ActionTile
            compact
            icon="chart"
            label="Kullanımını Gör"
            cost="Ücretsiz"
            onClick={() =>
              onInfo('Kullanımını Gör', 'Bu dönem 412 GB indirme, 38 GB yükleme yaptın. Kotasız tarifede olduğun için ek ücret yansımaz.')
            }
          />
          <ActionTile
            compact
            icon="wifi"
            label="Ping Testi"
            cost="Ücretsiz"
            onClick={() => onInfo('Ping Testi', 'Sunuculara ortalama gecikme 14 ms, jitter 2 ms. Oyun ve görüntülü görüşme için uygun aralıkta.')}
          />
        </TileGrid>
      </div>

      <Card className="px-4 py-2">
        <ListRow icon="star" label="Yıldız hareketlerim" hint={`${state.transactions.length} işlem`} onClick={onOpenStars} />
        <ListRow
          icon="receipt"
          label="Fatura haklarım"
          hint={`🧾 ×${state.invoiceRights} · 1 yıl geçerli`}
          onClick={onOpenStars}
        />
        <ListRow icon="gift" label="Ödül marketi" hint="Statik IP, Smartyfi, router, ücretsiz fatura" onClick={onOpenStars} />
        <ListRow icon="users" label="Arkadaşını getir"           hint="Sen 🧾 ×1, arkadaşın +12 yıldız" onClick={onReferral} />
      </Card>

      <p className="flex items-start gap-2 px-1 text-xs leading-5 text-zinc-400">
        <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0" />
        Bu ekran sunum amaçlı bir MVP'dir. İşlemler gerçek abonelik sistemine bağlanmaz.
      </p>
    </div>
  )
}
