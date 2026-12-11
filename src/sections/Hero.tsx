import { clubImages } from '../data/clubImages'
import { ClubImage } from '../components/ClubImage'
import { Link } from 'react-router-dom'
import { phoneHref } from '../data/clubContacts'

export function Hero() {
  return (
    <section className="flex flex-col items-start overflow-clip relative shrink-0 w-full">
      <div className="flex gap-11 items-center overflow-clip pb-7 pt-7.5 px-16 relative shrink-0 w-full hero-grid">
        <div className="flex flex-col gap-7.75 items-start overflow-clip relative shrink-0 w-147.25 hero-intro">
          <div className="[word-break:break-word] flex gap-3 items-center overflow-clip relative shrink-0">
            <p className="font-sans font-normal leading-3.5 relative shrink-0 text-accent text-[11px] whitespace-nowrap [340px]:block hidden">
              ●
            </p>
            <p className="font-sans font-semibold leading-4.25 relative shrink-0 text-muted text-[10px] [340px]:text-[13px] tracking-[1.1px] whitespace-pre">{`КОМПЬЮТЕРНЫЙ КЛУБ  /  САНКТ-ПЕТЕРБУРГ`}</p>
          </div>
          <h1 className="[word-break:break-word] flex flex-col font-display font-bold items-start relative shrink-0 whitespace-nowrap hero-title">
            <span className="leading-26.5 relative shrink-0 text-ink text-[85px] tracking-[-2.7px] hero-title-first">
              ИГРАЙ НА СВОЁМ
            </span>
            <span className="leading-30 relative shrink-0 text-accent text-[104px] tracking-[-1.9px] hero-title-accent">
              УРОВНЕ
            </span>
          </h1>
          <p className="[word-break:break-word] font-sans font-normal leading-7.5 relative shrink-0 text-muted text-xl w-122.5 fluid-copy">
            20 игровых ПК в двух залах. Собирай команду, выбирай место и приходи играть — мы открыты 24/7.
          </p>
          <div className="flex gap-3 items-start overflow-clip relative shrink-0 action-row">
            <a className="bg-accent flex items-center overflow-clip px-5 py-3.75 relative rounded-sm shrink-0 primary-action" href={phoneHref}>
              <p className="[word-break:break-word] font-sans font-semibold leading-4.75 relative shrink-0 text-[#101209] text-[15px] whitespace-pre">{`Забронировать ПК  ↗`}</p>
            </a>
            <Link className="border border-divider border-solid flex items-center overflow-clip px-5 py-3.75 relative rounded-sm shrink-0 secondary-action" to="/#pricing">
              <p className="[word-break:break-word] font-sans font-semibold leading-4.75 relative shrink-0 text-ink text-[15px] whitespace-pre">{`Смотреть тарифы  ↓`}</p>
            </Link>
          </div>
          <div className="[word-break:break-word] flex gap-2.5 items-center overflow-clip relative shrink-0 whitespace-nowrap bonus-row">
            <p className="font-sans font-semibold leading-4.75 relative shrink-0 text-accent text-lg">
              Бонус
            </p>
            <p className="font-sans font-normal leading-4.5 relative shrink-0 text-muted text-sm text-wrap w-full">
              на игровой баланс при первой регистрации
            </p>
          </div>
        </div>
        <div className="flex flex-col h-142 items-start overflow-clip relative rounded-md shrink-0 w-169.75 hero-media">
          <div className="h-full relative shrink-0 w-full club-photo">
            <ClubImage alt="Игроки за компьютерами в CyberPortal" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={clubImages.heroPhoto} />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-transparent via-transparent via-57% to-[#0c0d0feb]" />
          <div className="[word-break:break-word] absolute bg-base flex gap-2.5 items-start left-5.5 overflow-clip px-3 py-2.25 rounded-sm top-5.5 whitespace-nowrap">
            <p className="font-sans font-normal leading-3.25 relative shrink-0 text-accent text-[10px]">
              ●
            </p>
            <p className="font-sans font-semibold leading-3.5 relative shrink-0 text-ink text-[11px] tracking-[1px]">
              РЕАЛЬНОЕ ФОТО КЛУБА
            </p>
          </div>
          <div className="[word-break:break-word] absolute flex flex-col font-sans font-semibold gap-1 items-start left-6 overflow-clip whitespace-nowrap bottom-10">
            <p className="leading-3.75 relative shrink-0 text-accent text-xs tracking-[1.5px]">
              CYBERPORTAL / SPB
            </p>
            <p className="leading-7 relative shrink-0 text-ink text-[22px]">
              Пр. Ветеранов, 147В
            </p>
          </div>
          <div className="absolute flex flex-col items-start overflow-clip bottom-9 right-11">
            <p className="[word-break:break-word] font-display font-bold leading-9 relative shrink-0 text-ink text-[28px] whitespace-nowrap">
              24/7
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
