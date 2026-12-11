export function Promotions() {
  return (
    <section className="[word-break:break-word] bg-section flex flex-col gap-5.75 items-start overflow-clip pb-13.5 pt-12.5 px-16 relative shrink-0 w-full page-section" id="promotions">
      <div className="flex flex-col gap-3.25 items-start overflow-clip relative shrink-0 w-full">
        <p className="font-sans font-semibold leading-4.25 relative shrink-0 text-accent text-[13px] tracking-[1.5px] whitespace-nowrap">
          04 / БОНУСЫ
        </p>
        <div className="flex gap-7.5 items-center relative shrink-0 w-full section-heading">
          <h2 className="flex-[1_0_0] font-display font-bold leading-18.25 min-w-px relative text-ink text-[56px] tracking-[-0.7px]">
            АКЦИИ КЛУБА
          </h2>
          <p className="font-sans font-normal leading-6 relative shrink-0 text-muted w-102">
            Перед визитом уточни у администратора, какие акции действуют и как ими воспользоваться.
          </p>
        </div>
      </div>
      <div className="flex gap-3.5 items-start overflow-clip relative shrink-0 w-full offers-grid">
        <div className="bg-accent flex flex-[1_0_0] flex-col gap-2 items-start min-w-px overflow-clip pb-5 pt-4.5 px-4.75 relative rounded-[5px]">
          <p className="font-sans font-semibold leading-3.5 relative shrink-0 text-[#46502a] text-[11px] whitespace-nowrap">
            01
          </p>
          <p className="font-display font-bold leading-11.5 relative shrink-0 text-[#101209] text-[37px] whitespace-nowrap">
            БОНУС
          </p>
          <p className="font-sans font-semibold leading-6 min-w-full relative shrink-0 text-[#101209] text-[17px] w-min">
            При регистрации
          </p>
          <p className="font-sans font-normal leading-5 min-w-full relative shrink-0 text-[#31391d] text-[13px] w-min">
            На игровой баланс новым игрокам.
          </p>
        </div>
        <div className="bg-panel border border-outline border-solid flex flex-[1_0_0] flex-col gap-2 items-start min-w-px overflow-clip pb-5 pt-4.5 px-4.75 relative rounded-[5px]">
          <p className="font-sans font-semibold leading-3.5 relative shrink-0 text-muted text-[11px] whitespace-nowrap">
            02
          </p>
          <p className="font-display font-bold leading-11.5 relative shrink-0 text-accent text-[37px] whitespace-nowrap">
            ×2
          </p>
          <p className="font-sans font-semibold leading-6 min-w-full relative shrink-0 text-ink text-[17px] w-min">
            В день рождения
          </p>
          <p className="font-sans font-normal leading-5 min-w-full relative shrink-0 text-muted text-[13px] w-min">
            Удвоим пополнение в твой день рождения.
          </p>
        </div>
        <div className="bg-panel border border-outline border-solid flex flex-[1_0_0] flex-col gap-2 items-start min-w-px overflow-clip pb-5 pt-4.5 px-4.75 relative rounded-[5px]">
          <p className="font-sans font-semibold leading-3.5 relative shrink-0 text-muted text-[11px] whitespace-nowrap">
            03
          </p>
          <p className="font-display font-bold leading-11.5 relative shrink-0 text-accent text-[37px] whitespace-nowrap">
            ПОДАРОК
          </p>
          <p className="font-sans font-semibold leading-6 min-w-full relative shrink-0 text-ink text-[17px] w-min">
            За ночной пакет
          </p>
          <p className="font-sans font-normal leading-5 min-w-full relative shrink-0 text-muted text-[13px] w-min">
            Энергетик при покупке ночного пакета.
          </p>
        </div>
        <div className="bg-panel border border-outline border-solid flex flex-[1_0_0] flex-col gap-2 items-start min-w-px overflow-clip pb-5 pt-4.5 px-4.75 relative rounded-[5px]">
          <p className="font-sans font-semibold leading-3.5 relative shrink-0 text-muted text-[11px] whitespace-nowrap">
            04
          </p>
          <p className="font-display font-bold leading-11.5 relative shrink-0 text-accent text-[37px] whitespace-nowrap">
            20%
          </p>
          <p className="font-sans font-semibold leading-6 min-w-full relative shrink-0 text-ink text-[17px] w-min">
            За пополнение
          </p>
          <p className="font-sans font-normal leading-5 min-w-full relative shrink-0 text-muted text-[13px] w-min">
            Вернём 20% при пополнении от 3 000 ₽.
          </p>
        </div>
      </div>
    </section>
  )
}
