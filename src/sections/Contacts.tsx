import { clubImages } from '../data/clubImages'
import { ClubImage } from '../components/ClubImage'
import { phoneHref, phoneNumber, directionsUrl } from '../data/clubContacts'

export function Contacts() {
  return (
    <section className="bg-section flex flex-col items-start overflow-clip px-16 py-12.5 relative shrink-0 w-full page-section" id="contacts">
      <div className="flex gap-10 items-center overflow-clip relative shrink-0 w-full contact-grid">
        <div className="flex flex-[1_0_0] flex-col gap-4.5 items-start min-w-px overflow-clip relative">
          <p className="[word-break:break-word] font-sans font-semibold leading-4.25 relative shrink-0 text-accent text-[13px] tracking-[1.5px] whitespace-nowrap">
            06 / КОНТАКТЫ
          </p>
          <h2 className="[word-break:break-word] font-display font-bold leading-15.75 min-w-full relative shrink-0 text-ink text-[52px] tracking-[-0.5px] w-min">
            КАК НАС НАЙТИ
          </h2>
          <div className="[word-break:break-word] flex flex-col gap-1.75 items-start overflow-clip relative shrink-0 w-full">
            <p className="font-sans font-semibold leading-7 min-w-full relative shrink-0 text-ink text-[21px] w-min">
              Санкт-Петербург, пр. Ветеранов, 147В
            </p>
            <p className="font-sans font-normal leading-5.75 relative shrink-0 text-muted text-[15px] w-120.5 fluid-copy">
              Вход со двора, 2-й этаж здания МФЦ «Мои документы». Около 15 минут от метро «Проспект Ветеранов».
            </p>
          </div>
          <p className="[word-break:break-word] font-sans font-semibold leading-4.75 relative shrink-0 text-accent text-[15px] whitespace-pre">{`●  Открыто круглосуточно  /  ${phoneNumber}`}</p>
          <div className="flex gap-2.5 items-start overflow-clip relative shrink-0 action-row">
            <a className="bg-accent flex flex-col items-start overflow-clip px-4.5 py-3.5 relative rounded-sm shrink-0 primary-action" href={directionsUrl}>
              <p className="[word-break:break-word] font-sans font-semibold leading-4.5 relative shrink-0 text-[#101209] text-sm whitespace-pre">{`Построить маршрут  ↗`}</p>
            </a>
            <a className="border border-outline border-solid flex flex-col items-start overflow-clip px-4.5 py-3.5 relative rounded-[5px] shrink-0 secondary-action" href={phoneHref}>
              <p className="[word-break:break-word] font-sans font-semibold leading-4.5 relative shrink-0 text-ink text-sm whitespace-pre">{`Позвонить в клуб  ↗`}</p>
            </a>
          </div>
        </div>
        <div className="flex flex-col h-86.25 items-start overflow-clip relative rounded-[5px] shrink-0 w-147.5 contact-media">
          <div className="h-86.25 relative shrink-0 w-full">
            <ClubImage alt="Интерьер CyberPortal" loading="lazy" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={clubImages.contactPhoto} />
          </div>
        </div>
      </div>
    </section>
  )
}
