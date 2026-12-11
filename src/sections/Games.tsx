import { GameCarousel } from '../components/GameCarousel'


export function Games() {
  return (
    <section className="bg-section flex flex-col gap-6.75 items-start overflow-clip pb-15.5 pt-13.5 px-16 relative shrink-0 w-full page-section" id="games">
      <div className="flex flex-col gap-3.25 items-start overflow-clip relative shrink-0 w-full">
        <p className="[word-break:break-word] font-sans font-semibold leading-4.25 relative shrink-0 text-accent text-[13px] tracking-[1.5px] whitespace-nowrap">
          02 / БИБЛИОТЕКА
        </p>
        <div className="flex gap-7.5 items-center overflow-clip relative shrink-0 w-full section-heading">
          <h2 className="[word-break:break-word] flex-[1_0_0] font-display font-bold leading-16.25 min-w-px relative text-ink text-[56px] tracking-[-0.7px]">
            ВО ЧТО СЫГРАЕМ?
          </h2>
          <div className="flex flex-col items-start overflow-clip relative shrink-0 w-102">
            <p className="[word-break:break-word] font-sans font-normal leading-6 relative shrink-0 text-muted w-full">
              Популярные игры уже установлены. Уточни у администратора, для каких игр есть клубные аккаунты.
            </p>
          </div>
        </div>
      </div>
      <GameCarousel />
    </section>
  )
}
