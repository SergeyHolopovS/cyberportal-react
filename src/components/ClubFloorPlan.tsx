import clsx from 'clsx'

function Seat({ number, vip }: { number: number; vip: boolean }) {
  return (
    <span className={clsx(
      'flex h-5.75 w-full items-center justify-center rounded-[3px] bg-[#1d2025] text-[11px] font-semibold',
      vip ? 'text-accent' : 'text-ink',
    )}>
      {number}
    </span>
  )
}

// Номера перечислены сверху вниз в каждой колонке, как на плане клуба.
export function ClubFloorPlan() {
  return (
    <div className="bg-panel border border-outline border-solid flex gap-8 items-center overflow-clip p-6.5 relative rounded-[5px] shrink-0 w-full floor-plan">
      <div className="[word-break:break-word] flex flex-col gap-2.5 items-start overflow-clip relative shrink-0 w-82.5 floor-plan-copy">
        <p className="font-display font-bold leading-10 relative shrink-0 text-ink text-[31px] whitespace-nowrap">
          ПЛАН КЛУБА
        </p>
        <div className="font-sans font-normal leading-0 min-w-full relative shrink-0 text-muted text-[15px] w-min">
          <p className="leading-6 mb-0">Зал «Комфорт» — места 1–10.</p>
          <p className="leading-6">VIP-зал — места 11–20.</p>
        </div>
        <p className="font-sans font-semibold leading-4.25 relative shrink-0 text-accent text-[13px] whitespace-nowrap">
          Вход со двора · 2-й этаж
        </p>
      </div>
      <div className="flex flex-[1_0_0] gap-2 items-center min-w-px overflow-clip relative floor-plan-diagram">
        <div className="border border-outline border-solid flex flex-[1_0_0] flex-col gap-2.25 items-center min-w-px overflow-clip px-4 py-3 relative rounded-[5px]">
          <p className="[word-break:break-word] font-sans font-semibold leading-4.25 relative shrink-0 text-accent text-[13px] whitespace-nowrap">
            VIP
          </p>
          <div className="flex gap-3 items-start overflow-clip relative shrink-0 w-full">
            <div className="flex flex-[1_0_0] flex-col gap-1 items-start min-w-px overflow-clip relative">
              {[20, 19, 18, 17, 16].map((number) => (
                <Seat key={number} number={number} vip={true} />
              ))}
            </div>
            <div className="flex flex-[1_0_0] flex-col gap-1 items-start min-w-px overflow-clip relative">
              {[11, 12, 13, 14, 15].map((number) => (
                <Seat key={number} number={number} vip={true} />
              ))}
            </div>
          </div>
        </div>
        <div className="border border-outline border-solid flex flex-[1_0_0] flex-col gap-2.25 items-center min-w-px overflow-clip px-4 py-3 relative rounded-[5px]">
          <p className="[word-break:break-word] font-sans font-semibold leading-4.25 relative shrink-0 text-ink text-[13px] whitespace-nowrap">
            Комфорт
          </p>
          <div className="flex gap-3 items-start overflow-clip relative shrink-0 w-full">
            <div className="flex flex-[1_0_0] flex-col gap-1 items-start min-w-px overflow-clip relative">
              {[10, 9, 8, 7, 6].map((number) => (
                <Seat key={number} number={number} vip={false} />
              ))}
            </div>
            <div className="flex flex-[1_0_0] flex-col gap-1 items-start min-w-px overflow-clip relative">
              {[1, 2, 3, 4, 5].map((number) => (
                <Seat key={number} number={number} vip={false} />
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-1.75 items-start overflow-clip relative shrink-0">
          <div className="border border-outline border-solid flex flex-col h-7.75 items-center justify-center overflow-clip relative rounded-[5px] shrink-0 w-28.25">
            <p className="[word-break:break-word] font-sans font-semibold leading-3.5 relative shrink-0 text-muted text-[11px] whitespace-nowrap">
              WC
            </p>
          </div>
          <div className="border border-outline border-solid flex flex-col h-7.75 items-center justify-center overflow-clip relative rounded-[5px] shrink-0 w-28.25">
            <p className="[word-break:break-word] font-sans font-semibold leading-3.5 relative shrink-0 text-muted text-[11px] whitespace-nowrap">
              Бар
            </p>
          </div>
          <div className="border border-outline border-solid flex flex-col h-7.75 items-center justify-center overflow-clip relative rounded-[5px] shrink-0 w-28.25">
            <p className="[word-break:break-word] font-sans font-semibold leading-3.5 relative shrink-0 text-muted text-[11px] whitespace-nowrap">
              Админ
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
