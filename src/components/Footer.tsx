import { whatsappUrl } from '../data/clubContacts'

export function Footer() {
  return (
    <footer className="flex flex-col items-start overflow-clip px-16 relative shrink-0 w-full">
      <div className="bg-outline h-px relative shrink-0 w-full" />
      <div className="[word-break:break-word] flex items-center justify-between overflow-clip py-7 relative shrink-0 w-full whitespace-nowrap footer-row gap-2">
        <div className="flex font-display font-bold gap-0.75 items-start leading-8 overflow-clip relative shrink-0 text-[25px]">
          <p className="relative shrink-0 text-ink">
            CYBER
          </p>
          <p className="relative shrink-0 text-accent">
            PORTAL
          </p>
        </div>
        <p className="font-sans font-normal leading-4.25 relative shrink-0 text-muted text-[13px] text-wrap w-full">
          © 2026 CyberPortal · Компьютерный клуб в Санкт-Петербурге
        </p>
        <div className="flex font-sans font-semibold gap-4.75 items-start leading-4.25 overflow-clip relative shrink-0 text-ink text-[13px]">
          <p className="relative shrink-0">
            ВКонтакте ↗
          </p>
          <p className="relative shrink-0">
            Telegram ↗
          </p>
          <a className="relative shrink-0 interactive-link" href={whatsappUrl}>
            WhatsApp ↗
          </a>
        </div>
      </div>
    </footer>
  )
}
