export function ClubStats() {
  return (
    <section className="flex flex-col items-start overflow-clip relative shrink-0 w-full">
      <div className="[word-break:break-word] flex items-start overflow-clip px-16 relative shrink-0 w-full whitespace-nowrap stats-grid">
        <div className="bg-panel border border-divider border-solid flex flex-[1_0_0] gap-3.5 items-center justify-center min-w-px overflow-clip px-4 py-5.5 relative">
          <p className="font-display font-bold leading-10.5 relative shrink-0 text-accent text-[35px]">
            20
          </p>
          <p className="font-sans font-semibold leading-4.75 relative shrink-0 text-ink text-[15px]">
            игровых мест
          </p>
        </div>
        <div className="bg-panel border border-divider border-solid flex flex-[1_0_0] gap-3.5 items-center justify-center min-w-px overflow-clip px-4 py-5.5 relative">
          <p className="font-display font-bold leading-10.5 relative shrink-0 text-accent text-[35px]">
            2
          </p>
          <p className="font-sans font-semibold leading-4.75 relative shrink-0 text-ink text-[15px]">
            игровых зала
          </p>
        </div>
        <div className="bg-panel border border-divider border-solid flex flex-[1_0_0] gap-3.5 items-center justify-center min-w-px overflow-clip px-4 py-5.5 relative">
          <p className="font-display font-bold leading-10.5 relative shrink-0 text-accent text-[35px]">
            280 Гц
          </p>
          <p className="font-sans font-semibold leading-4.75 relative shrink-0 text-ink text-[15px]">
            мониторы в VIP
          </p>
        </div>
        <div className="bg-panel border border-divider border-solid flex flex-[1_0_0] gap-3.5 items-center justify-center min-w-px overflow-clip px-4 py-5.5 relative">
          <p className="font-display font-bold leading-10.5 relative shrink-0 text-accent text-[35px]">
            24/7
          </p>
          <p className="font-sans font-semibold leading-4.75 relative shrink-0 text-ink text-[15px]">
            без выходных
          </p>
        </div>
      </div>
    </section>
  )
}
